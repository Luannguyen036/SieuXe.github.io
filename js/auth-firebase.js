import { firebaseConfig } from './firebase-config.js';

const status = document.querySelector('[data-auth-status]');
const form = document.querySelector('[data-auth-form]');
const submit = form?.querySelector('[type="submit"]');
const isConfigured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('REPLACE_') &&
  firebaseConfig.authDomain && !firebaseConfig.authDomain.includes('PROJECT_ID') &&
  firebaseConfig.projectId && !firebaseConfig.projectId.includes('PROJECT_ID') &&
  firebaseConfig.appId && !firebaseConfig.appId.startsWith('REPLACE_');

if (!isConfigured) {
  if (status) status.innerHTML = 'Firebase chưa được cấu hình. Quản trị viên cần hoàn tất <a href="../FIREBASE-SETUP.md">hướng dẫn kết nối</a> trước khi sử dụng tài khoản.';
  if (submit) submit.disabled = true;
} else {
  const [{ initializeApp }, authSdk] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js')
  ]);
  const app = initializeApp(firebaseConfig);
  const auth = authSdk.getAuth(app);
  const mode = form?.dataset.authForm;

  function show(message, isError) {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('auth-error', Boolean(isError));
  }

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    submit.disabled = true;
    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    const password = String(data.get('password') || '');
    try {
      if (mode === 'register') {
        const confirm = String(data.get('confirm-password') || '');
        if (password.length < 8) throw new Error('Mật khẩu cần có ít nhất 8 ký tự.');
        if (password !== confirm) throw new Error('Mật khẩu xác nhận chưa khớp.');
        const result = await authSdk.createUserWithEmailAndPassword(auth, email, password);
        await authSdk.sendEmailVerification(result.user);
        await authSdk.signOut(auth);
        show('Đã tạo tài khoản. Hãy kiểm tra email và xác minh địa chỉ trước khi đăng nhập.', false);
      } else {
        const result = await authSdk.signInWithEmailAndPassword(auth, email, password);
        if (!result.user.emailVerified) {
          await authSdk.sendEmailVerification(result.user);
          await authSdk.signOut(auth);
          show('Email chưa được xác minh. Firebase đã gửi lại thư xác minh; vui lòng kiểm tra hộp thư.', true);
          return;
        }
        show('Đăng nhập thành công. Tài khoản của bạn đã được xác minh.', false);
        const next = new URLSearchParams(window.location.search).get('next');
        if (next && next.startsWith('/') && !next.startsWith('//')) window.location.href = next;
      }
    } catch (error) {
      const messages = {
        'auth/email-already-in-use': 'Email này đã có tài khoản. Hãy đăng nhập hoặc dùng chức năng quên mật khẩu.',
        'auth/invalid-email': 'Địa chỉ email chưa hợp lệ.',
        'auth/invalid-credential': 'Email hoặc mật khẩu không đúng.',
        'auth/weak-password': 'Mật khẩu cần có ít nhất 8 ký tự.',
        'auth/too-many-requests': 'Có quá nhiều lần thử. Vui lòng chờ một lúc rồi thử lại.',
        'auth/network-request-failed': 'Không kết nối được Firebase. Kiểm tra mạng rồi thử lại.'
      };
      show(messages[error.code] || error.message || 'Không thể hoàn tất yêu cầu. Vui lòng thử lại.', true);
    } finally {
      submit.disabled = false;
    }
  });

  document.querySelector('[data-password-reset]')?.addEventListener('click', async () => {
    const email = form.elements.email.value.trim();
    if (!email) { show('Nhập email trước, rồi chọn quên mật khẩu.', true); form.elements.email.focus(); return; }
    try {
      await authSdk.sendPasswordResetEmail(auth, email);
      show('Đã gửi liên kết đặt lại mật khẩu. Hãy kiểm tra email.', false);
    } catch (error) {
      show(error.code === 'auth/user-not-found' ? 'Không tìm thấy tài khoản với email này.' : 'Không gửi được email đặt lại mật khẩu. Vui lòng thử lại.', true);
    }
  });
}
