(function () {
  var form = document.getElementById('apex-contact-form');
  if (!form) return;
  var status = document.getElementById('lien-he-form-status');
  var submitButton = form.querySelector('[type="submit"]');
  var recipient = 'ln7504023@gmail.com';

  function buildLetter(data) {
    return [
      '✦ APEX MOTORS · THIỆP YÊU CẦU TƯ VẤN XE ✦',
      '',
      'Xin chào APEX Motors,',
      'Tôi muốn được tư vấn về mẫu xe dưới đây:',
      '',
      'Họ và tên: ' + data.get('name'),
      'Điện thoại: ' + data.get('phone'),
      'Email phản hồi: ' + (data.get('email') || 'Không cung cấp'),
      'Mẫu xe: ' + data.get('vehicle'),
      'Nhu cầu: ' + data.get('topic'),
      'Khu vực nhận xe: ' + (data.get('area') || 'Chưa cung cấp'),
      '',
      'Lời nhắn:',
      data.get('message') || 'Xin vui lòng liên hệ để tư vấn chi tiết.',
      '',
      'Mong APEX phản hồi giúp tôi về giá hiện tại, ưu đãi thực tế, tình trạng xe và thời gian giao xe.',
      '',
      'Trân trọng,',
      data.get('name'),
      '',
      'Lưu ý: Giá/ưu đãi hiển thị trên website là minh họa tham khảo, cần xác nhận trước khi mua.'
    ].join('\n');
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var data = new FormData(form);
    if (String(data.get('_honey') || '').trim()) return;
    var email = String(data.get('email') || '').trim();
    var subject = '[APEX MOTORS] Thiệp tư vấn xe · ' + data.get('vehicle');
    var letter = buildLetter(data);
    submitButton.disabled = true;
    submitButton.textContent = 'ĐANG GỬI THIỆP…';
    status.textContent = 'Đang gửi yêu cầu bảo mật đến hộp thư APEX Motors…';
    try {
      var response = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(recipient), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: subject,
          _template: 'box',
          _captcha: 'false',
          _replyto: email || undefined,
          _honey: '',
          name: data.get('name'),
          phone: data.get('phone'),
          email: email || 'Không cung cấp',
          vehicle: data.get('vehicle'),
          enquiry: data.get('topic'),
          area: data.get('area') || 'Chưa cung cấp',
          message: letter
        })
      });
      var result = await response.json();
      if (!response.ok || result.success === false) throw new Error('Email provider rejected the request');
      status.textContent = 'Đã gửi thiệp yêu cầu đến Gmail APEX Motors. APEX sẽ liên hệ lại sau khi xác nhận thông tin.';
      form.reset();
      var requestedVehicle = new URLSearchParams(window.location.search).get('xe');
      if (requestedVehicle) {
        var option = Array.from(form.elements.vehicle.options).find(function (item) {
          return item.text.toLocaleLowerCase('vi').includes(requestedVehicle.split('·')[0].trim().toLocaleLowerCase('vi'));
        });
        if (option) form.elements.vehicle.value = option.value;
      }
      submitButton.textContent = 'ĐÃ GỬI THIỆP ✓';
    } catch (error) {
      status.textContent = 'Chưa gửi được tự động. Đang mở email để bạn gửi thiệp thủ công.';
      var mailto = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(letter);
      window.location.href = mailto;
      submitButton.disabled = false;
      submitButton.textContent = 'GỬI LẠI YÊU CẦU';
    }
  });
})();
