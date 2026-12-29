(function () {
  'use strict';

  // Recipient is the APEX Gmail inbox configured for this contact form.
  var RECIPIENT = 'ln7504023@gmail.com';
  var COOLDOWN_KEY = 'apexContactLastSent';

  function text(key) { return window.apexTranslate ? window.apexTranslate(key) : key; }
  function createRequestId(now) {
    var stamp = now.getFullYear().toString() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0') + '-' +
      String(now.getHours()).padStart(2, '0') +
      String(now.getMinutes()).padStart(2, '0');
    var suffix = window.crypto && crypto.getRandomValues
      ? crypto.getRandomValues(new Uint32Array(1))[0].toString(36).slice(-5).toUpperCase()
      : Math.random().toString(36).slice(2, 7).toUpperCase();
    return 'APEX-' + stamp + '-' + suffix;
  }

  window.apexGuiYeuCau = async function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    var button = form.querySelector('[type="submit"]');
    var status = document.getElementById('apex-form-status');
    var name = document.getElementById('apex-name').value.trim();
    var phone = document.getElementById('apex-phone').value.trim();
    var email = document.getElementById('apex-email').value.trim();
    var car = document.getElementById('apex-car').value;
    var message = document.getElementById('apex-message').value.trim();
    var note = document.getElementById('apex-note').value.trim();
    var honeypot = document.getElementById('apex-website').value;

    if (!form.reportValidity()) return;
    if (honeypot) return;
    if (name.length < 2 || !/^[+()\d\s.-]{8,24}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = text('Vui lòng kiểm tra tên, email và số điện thoại.');
      return;
    }

    var lastSent = 0;
    try { lastSent = Number(localStorage.getItem(COOLDOWN_KEY) || 0); } catch (_) {}
    if (Date.now() - lastSent < 60000) {
      status.textContent = text('Vui lòng chờ một phút trước khi gửi yêu cầu khác.');
      return;
    }

    var createdAt = new Date();
    var requestId = createRequestId(createdAt);
    var dateText = createdAt.toLocaleString('vi-VN', { dateStyle: 'medium', timeStyle: 'short' });
    var subject = 'APEX AUTO · Yêu cầu xe ' + car + ' · ' + requestId;
    var body = [
      'PHIẾU YÊU CẦU TƯ VẤN XE GIA ĐÌNH',
      'Mã yêu cầu: ' + requestId,
      'Thời gian gửi: ' + dateText,
      '',
      'THÔNG TIN KHÁCH HÀNG',
      'Họ và tên: ' + name,
      'Số điện thoại: ' + phone,
      'Email phản hồi: ' + email,
      '',
      'XE QUAN TÂM',
      'Mẫu xe: ' + car,
      'Nội dung yêu cầu: ' + message,
      'Lời nhắn thêm: ' + (note || 'Không có'),
      '',
      'Đây là yêu cầu tư vấn, chưa phải xác nhận mua bán/đặt cọc.',
      'Vui lòng liên hệ khách hàng để xác nhận thông tin và nhu cầu.'
    ].join('\n');

    var payload = new FormData();
    payload.append('request_id', requestId);
    payload.append('submitted_at', dateText);
    payload.append('customer_name', name);
    payload.append('customer_phone', phone);
    payload.append('customer_email', email);
    payload.append('vehicle_of_interest', car);
    payload.append('enquiry', message);
    payload.append('additional_note', note || 'Không có');
    payload.append('_subject', subject);
    payload.append('_template', 'box');
    payload.append('_captcha', 'false');
    payload.append('_replyto', email);
    payload.append('_honey', '');
    payload.append('message', body);

    var originalLabel = button.textContent;
    button.disabled = true;
    button.textContent = text('Đang gửi…');
    status.textContent = text('Đang gửi phiếu yêu cầu về Gmail APEX…');

    try {
      var response = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(RECIPIENT), {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload
      });
      var result = await response.json();
      if (!response.ok || result.success === false) throw new Error('Submission failed');
      try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch (_) {}
      status.textContent = text('Đã gửi yêu cầu ' + requestId + '. Đây là phiếu tư vấn, chưa phải đơn mua bán.');
      form.reset();
      if (window.populateContactCars) window.populateContactCars();
    } catch (_) {
      status.textContent = text('Chưa gửi được yêu cầu. Kiểm tra kết nối; nếu đây là lần đầu, hãy xác minh email nhận từ FormSubmit trong Gmail APEX rồi thử lại.');
    } finally {
      button.disabled = false;
      button.textContent = originalLabel;
    }
  };
})();
