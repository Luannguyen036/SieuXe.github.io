// Firebase Email/Password auth for production. When Firebase config is still a placeholder,
// provide an explicitly labelled, same-browser demo using salted PBKDF2 verifiers.
import { firebaseConfig } from './firebase-config.js';

const status = document.querySelector('[data-auth-status]');
const form = document.querySelector('[data-auth-form]');
const button = form && form.querySelector('[type="submit"]');
const demoAccountsKey = 'apexDemoAccounts';
const demoSessionKey = 'apexDemoSession';

function showAuth(message, error) {
  if (!status) return;
  status.textContent = message;
  status.classList.toggle('auth-error', Boolean(error));
}
function notifyAuth(user) {
  if (typeof window.capNhatMenu === 'function') window.capNhatMenu();
  document.dispatchEvent(new CustomEvent('apexAuthChanged', { detail: { user: user || null } }));
}
function readDemoAccounts() {
  try {
    const value = JSON.parse(localStorage.getItem(demoAccountsKey) || '[]');
    return Array.isArray(value) ? value : [];
  } catch (_) { return []; }
}
function toHex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}
function fromHex(value) {
  const bytes = new Uint8Array(value.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(value.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}
async function passwordVerifier(password, salt) {
  if (!window.crypto || !window.crypto.subtle) throw new Error('Secure password hashing is unavailable. Open the site over HTTPS.');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const result = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, key, 256);
  return new Uint8Array(result);
}
function sameBytes(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
function saveDemoSession(user) {
  const session = { email: user.email, name: user.name || '' };
  localStorage.setItem(demoSessionKey, JSON.stringify(session));
  localStorage.setItem('apexSignedIn', 'yes');
  localStorage.setItem('apexEmail', user.email);
  window.apexFirebaseSignOut = async () => {
    localStorage.removeItem(demoSessionKey);
    localStorage.removeItem('apexEmail');
    localStorage.removeItem('apexSignedIn');
    notifyAuth(null);
  };
  window.apexGetIdToken = async () => '';
  notifyAuth({ email: user.email, displayName: user.name || '' });
}

async function runDemoAuth() {
  let session = null;
  try { session = JSON.parse(localStorage.getItem(demoSessionKey) || 'null'); } catch (_) {}
  if (session && session.email) saveDemoSession(session);
  else {
    localStorage.removeItem('apexSignedIn');
    localStorage.removeItem('apexEmail');
    window.apexFirebaseSignOut = async () => {};
    window.apexGetIdToken = async () => '';
  }
  document.dispatchEvent(new CustomEvent('apexAuthReady', { detail: { configured: false, demo: true } }));
  if (!form) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (button) button.disabled = true;
    const data = new FormData(form);
    const email = String(data.get('email') || '').trim().toLowerCase();
    const password = String(data.get('password') || '');
    try {
      if (form.dataset.authForm === 'register') {
        const name = String(data.get('name') || '').trim();
        const confirm = String(data.get('confirm-password') || '');
        if (name.length < 2) throw new Error('Họ và tên cần có ít nhất 2 ký tự.');
        if (password.length < 8) throw new Error('Mật khẩu cần có ít nhất 8 ký tự.');
        if (password !== confirm) throw new Error('Mật khẩu xác nhận chưa khớp.');
        const accounts = readDemoAccounts();
        if (accounts.some(user => user.email === email)) throw new Error('Email này đã được đăng ký trên trình duyệt này.');
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const verifier = await passwordVerifier(password, salt);
        accounts.push({ email, name, salt: toHex(salt), verifier: toHex(verifier), createdAt: new Date().toISOString() });
        localStorage.setItem(demoAccountsKey, JSON.stringify(accounts));
        form.reset();
        showAuth('Đã tạo tài khoản demo trên trình duyệt này. Giờ bạn có thể đăng nhập.', false);
      } else {
        const user = readDemoAccounts().find(item => item.email === email);
        if (!user) throw new Error('Không tìm thấy tài khoản demo trên trình duyệt này. Hãy đăng ký trước.');
        const verifier = await passwordVerifier(password, fromHex(user.salt));
        if (!sameBytes(verifier, fromHex(user.verifier))) throw new Error('Email hoặc mật khẩu không đúng.');
        saveDemoSession(user);
        showAuth('Đăng nhập demo thành công trên trình duyệt này.', false);
        const next = new URLSearchParams(location.search).get('next');
        if (next && next.startsWith('/') && !next.startsWith('//')) location.href = next;
      }
    } catch (error) {
      showAuth(error.message || 'Không thể hoàn tất yêu cầu.', true);
    } finally {
      if (button) button.disabled = false;
    }
  });

  const reset = form.querySelector('[data-password-reset]');
  if (reset) reset.addEventListener('click', () => showAuth('Chế độ demo không gửi email đặt lại mật khẩu. Tài khoản chỉ nằm trên trình duyệt này; hãy dùng một email demo khác nếu cần bắt đầu lại.', true));
}

const configured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('REPLACE_') &&
  firebaseConfig.authDomain && !firebaseConfig.authDomain.includes('PROJECT_ID') &&
  firebaseConfig.projectId && !firebaseConfig.projectId.includes('PROJECT_ID') &&
  firebaseConfig.appId && !firebaseConfig.appId.startsWith('REPLACE_');

if (!configured) {
  runDemoAuth();
} else {
  const [{ initializeApp }, sdk] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js')
  ]);
  const auth = sdk.getAuth(initializeApp(firebaseConfig));
  window.apexFirebaseSignOut = () => sdk.signOut(auth);
  window.apexGetIdToken = async () => auth.currentUser && auth.currentUser.emailVerified ? auth.currentUser.getIdToken() : '';
  sdk.onAuthStateChanged(auth, user => {
    const readyUser = user && user.emailVerified ? user : null;
    if (readyUser) { localStorage.setItem('apexSignedIn', 'yes'); localStorage.setItem('apexEmail', readyUser.email || ''); }
    else { localStorage.removeItem('apexSignedIn'); localStorage.removeItem('apexEmail'); }
    if (typeof window.capNhatMenu === 'function') window.capNhatMenu();
    document.dispatchEvent(new CustomEvent('apexAuthChanged', { detail: { user: readyUser } }));
  });
  document.dispatchEvent(new CustomEvent('apexAuthReady', { detail: { configured: true, demo: false } }));
  if (form) {
    const mode = form.dataset.authForm;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (button) button.disabled = true;
      const data = new FormData(form);
      const email = String(data.get('email') || '').trim();
      const password = String(data.get('password') || '');
      try {
        if (mode === 'register') {
          const name = String(data.get('name') || '').trim();
          const confirm = String(data.get('confirm-password') || '');
          if (password.length < 8) throw new Error('Mật khẩu cần có ít nhất 8 ký tự.');
          if (password !== confirm) throw new Error('Mật khẩu xác nhận chưa khớp.');
          const result = await sdk.createUserWithEmailAndPassword(auth, email, password);
          await sdk.updateProfile(result.user, { displayName: name });
          await sdk.sendEmailVerification(result.user);
          await sdk.signOut(auth);
          showAuth('Đã gửi thư xác minh. Hãy xác minh email trước khi đăng nhập.', false);
        } else {
          const result = await sdk.signInWithEmailAndPassword(auth, email, password);
          if (!result.user.emailVerified) {
            await sdk.sendEmailVerification(result.user);
            await sdk.signOut(auth);
            throw new Error('Email chưa xác minh. Đã gửi lại thư xác minh.');
          }
          showAuth('Đăng nhập thành công.', false);
          const next = new URLSearchParams(location.search).get('next');
          if (next && next.startsWith('/') && !next.startsWith('//')) location.href = next;
        }
      } catch (error) {
        const messages = {
          'auth/email-already-in-use': 'Email này đã được đăng ký.',
          'auth/invalid-email': 'Email chưa hợp lệ.',
          'auth/invalid-credential': 'Email hoặc mật khẩu không đúng.',
          'auth/weak-password': 'Mật khẩu cần có ít nhất 8 ký tự.',
          'auth/too-many-requests': 'Có quá nhiều lần thử. Hãy chờ rồi thử lại.',
          'auth/network-request-failed': 'Mạng không ổn định. Hãy thử lại.'
        };
        showAuth(messages[error.code] || error.message || 'Không thể hoàn tất yêu cầu.', true);
      } finally { if (button) button.disabled = false; }
    });
    const reset = form.querySelector('[data-password-reset]');
    if (reset) reset.addEventListener('click', async () => {
      const address = form.elements.email.value.trim();
      if (!address) { showAuth('Nhập email trước, rồi chọn quên mật khẩu.', true); form.elements.email.focus(); return; }
      try { await sdk.sendPasswordResetEmail(auth, address); showAuth('Đã gửi liên kết đặt lại mật khẩu.', false); }
      catch (_) { showAuth('Không gửi được email đặt lại mật khẩu. Hãy kiểm tra địa chỉ rồi thử lại.', true); }
    });
  }
}
