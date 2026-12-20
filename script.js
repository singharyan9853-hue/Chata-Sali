let odiaMode = false;
function toggleLanguage(){
  odiaMode = !odiaMode;
  document.querySelectorAll('[data-en][data-or]').forEach(el => {
    el.textContent = odiaMode ? el.dataset.or : el.dataset.en;
  });
  document.getElementById('langBtn').textContent = odiaMode ? 'ଓଡ଼ିଆ · EN' : 'EN · ଓଡ଼ିଆ';
  document.documentElement.lang = odiaMode ? 'or' : 'en';
}
document.getElementById('admissionForm').addEventListener('submit', function(e){
  e.preventDefault();
  const data = new FormData(this);
  const student = (data.get('student') || '').trim();
  const phone = (data.get('phone') || '').trim();
  const course = data.get('course') || '';
  const message = (data.get('message') || '').trim();
  if(!/^[0-9]{10}$/.test(phone)){ document.getElementById('formStatus').textContent='Please enter a valid 10-digit phone number.'; return; }
  const text = `Admission Inquiry - Chata Sali%0AStudent: ${encodeURIComponent(student)}%0APhone: ${encodeURIComponent(phone)}%0ACourse: ${encodeURIComponent(course)}%0AMessage: ${encodeURIComponent(message)}`;
  document.getElementById('formStatus').textContent='Opening WhatsApp. Please press Send there to submit your inquiry.';
  window.open('https://wa.me/919861889554?text='+text, '_blank');
});