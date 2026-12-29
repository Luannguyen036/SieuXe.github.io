(function(){
'use strict';
var RECIPIENT='ln7504023@gmail.com';
var KEY='apexContactLastSent';
function tr(s){return window.apexTranslate?window.apexTranslate(s):s;}
window.apexGuiYeuCau=async function(event){
 event.preventDefault();var form=event.currentTarget,button=form.querySelector('[type=submit]'),status=document.getElementById('apex-form-status');
 var name=document.getElementById('apex-name').value.trim(),phone=document.getElementById('apex-phone').value.trim(),email=document.getElementById('apex-email').value.trim(),car=document.getElementById('apex-car').value,message=document.getElementById('apex-message').value.trim(),note=document.getElementById('apex-note').value.trim(),honey=document.getElementById('apex-website').value;
 if(!form.reportValidity())return;if(honey)return;
 if(name.length<2||!/^[+()\d\s.-]{8,24}$/.test(phone)||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){status.textContent=tr('Vui lòng kiểm tra tên, email và số điện thoại.');return;}
 var last=0;try{last=Number(localStorage.getItem(KEY)||0)}catch(e){}if(Date.now()-last<60000){status.textContent=tr('Vui lòng chờ một phút trước khi gửi yêu cầu khác.');return;}
 var subject='APEX AUTO · Yêu cầu tư vấn xe gia đình · '+car;
 var body=['APEX AUTO · YÊU CẦU TƯ VẤN XE GIA ĐÌNH','','Xin chào APEX AUTO,','Tôi muốn được tư vấn mẫu xe gia đình dưới đây:','', 'Họ và tên: '+name,'Email phản hồi: '+email,'Số điện thoại: '+phone,'Mẫu xe gia đình quan tâm: '+car,'Nội dung cần tư vấn: '+message,'Lời nhắn riêng: '+(note||'Không có'),'','Xin vui lòng phản hồi qua email hoặc số điện thoại ở trên.','','Trân trọng,',name].join('\n');
 var payload=new FormData();payload.append('name',name);payload.append('email',email);payload.append('phone',phone);payload.append('vehicle',car);payload.append('enquiry',message);payload.append('note',note);payload.append('_subject',subject);payload.append('_template','box');payload.append('_captcha','false');payload.append('_replyto',email);payload.append('_honey','');payload.append('message',body);
 button.disabled=true;var original=button.textContent;button.textContent=tr('Đang gửi…');status.textContent=tr('Đang gửi thiệp liên hệ…');
 try{var res=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(RECIPIENT),{method:'POST',headers:{Accept:'application/json'},body:payload});var data=await res.json();if(!res.ok||data.success===false)throw Error(data.message||'Submission failed');try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}status.textContent=tr('Đã gửi thành công. Nếu đây là lần gửi đầu, FormSubmit có thể yêu cầu xác minh hộp thư nhận trước khi chuyển tiếp.');form.reset();if(window.populateContactCars)window.populateContactCars();}
 catch(err){status.textContent=tr('Gửi thất bại. Hãy thử lại sau; nếu email FormSubmit chưa xác minh thì cần xác minh trước.');}
 finally{button.disabled=false;button.textContent=original;}
};
})();
