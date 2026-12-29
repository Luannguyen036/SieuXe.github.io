// Xác thực email bằng Firebase; mật khẩu chỉ được Firebase lưu và xử lý.
import { firebaseConfig } from './firebase-config.js';
const status = document.querySelector('[data-auth-status]');
const form = document.querySelector('[data-auth-form]');
const button = form && form.querySelector('[type="submit"]');
function showAuth(message, error) {
  if (!status) return;
  status.textContent = message;
  status.classList.toggle('auth-error', Boolean(error));
}
const configured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('REPLACE_') &&
  firebaseConfig.authDomain && !firebaseConfig.authDomain.includes('PROJECT_ID') &&
  firebaseConfig.projectId && !firebaseConfig.projectId.includes('PROJECT_ID') &&
  firebaseConfig.appId && !firebaseConfig.appId.startsWith('REPLACE_');
if (!configured) {
  localStorage.removeItem('apexSignedIn');
  localStorage.removeItem('apexEmail');
  showAuth('Tài khoản hiện chưa được cấu hình. Vui lòng thử lại sau.', true);
  if (button) button.disabled = true;
  document.dispatchEvent(new CustomEvent('apexAuthReady', {detail:{configured:false}}));
} else {
  const [{initializeApp}, sdk] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js')
  ]);
  const auth = sdk.getAuth(initializeApp(firebaseConfig));
  window.apexFirebaseSignOut = () => sdk.signOut(auth);
  window.apexGetIdToken = async () => auth.currentUser && auth.currentUser.emailVerified ? auth.currentUser.getIdToken() : '';
  sdk.onAuthStateChanged(auth, user => {
    const readyUser = user && user.emailVerified ? user : null;
    if (readyUser) { localStorage.setItem('apexSignedIn','yes'); localStorage.setItem('apexEmail',readyUser.email || ''); }
    else { localStorage.removeItem('apexSignedIn'); localStorage.removeItem('apexEmail'); }
    if (typeof window.capNhatMenu === 'function') window.capNhatMenu();
    document.dispatchEvent(new CustomEvent('apexAuthChanged',{detail:{user:readyUser}}));
  });
  document.dispatchEvent(new CustomEvent('apexAuthReady',{detail:{configured:true}}));
  if (form) {
    const mode = form.dataset.authForm;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      button.disabled = true;
      const data = new FormData(form);
      const email = String(data.get('email') || '').trim();
      const password = String(data.get('password') || '');
      try {
        if (mode === 'register') {
          const name = String(data.get('name') || '').trim();
          const confirm = String(data.get('confirm-password') || '');
          if (password.length < 8) throw new Error('Mật khẩu cần có ít nhất 8 ký tự.');
          if (password !== confirm) throw new Error('Mật khẩu xác nhận chưa khớp.');
          const result = await sdk.createUserWithEmailAndPassword(auth,email,password);
          await sdk.updateProfile(result.user,{displayName:name});
          await sdk.sendEmailVerification(result.user);
          await sdk.signOut(auth);
          showAuth('Đã gửi thư xác minh. Hãy xác minh email trước khi đăng nhập.',false);
        } else {
          const result = await sdk.signInWithEmailAndPassword(auth,email,password);
          if (!result.user.emailVerified) {
            await sdk.sendEmailVerification(result.user);
            await sdk.signOut(auth);
            throw new Error('Email chưa xác minh. Đã gửi lại thư xác minh.');
          }
          showAuth('Đăng nhập thành công.',false);
          const next = new URLSearchParams(location.search).get('next');
          if (next && next.startsWith('/') && !next.startsWith('//')) location.href = next;
        }
      } catch (error) {
        const messages = {
          'auth/email-already-in-use':'Email này đã được đăng ký.',
          'auth/invalid-email':'Email chưa hợp lệ.',
          'auth/invalid-credential':'Email hoặc mật khẩu không đúng.',
          'auth/weak-password':'Mật khẩu cần có ít nhất 8 ký tự.',
          'auth/too-many-requests':'Có quá nhiều lần thử. Hãy chờ rồi thử lại.',
          'auth/network-request-failed':'Mạng không ổn định. Hãy thử lại.'
        };
        showAuth(messages[error.code] || error.message || 'Không thể hoàn tất yêu cầu.',true);
      } finally { button.disabled = false; }
    });
    form.querySelector('[data-password-reset]')?.addEventListener('click',async () => {
      const address = form.elements.email.value.trim();
      if (!address) { showAuth('Nhập email trước, rồi chọn quên mật khẩu.',true); form.elements.email.focus(); return; }
      try { await sdk.sendPasswordResetEmail(auth,address); showAuth('Đã gửi liên kết đặt lại mật khẩu.',false); }
      catch (error) { showAuth('Không gửi được email đặt lại mật khẩu. Hãy kiểm tra địa chỉ rồi thử lại.',true); }
    });
  }
}
