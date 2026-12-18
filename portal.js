const deployment = 'https://script.google.com/macros/s/AKfycbz-bKTBFgHQE1a9iD1bdJCWXkOSsmeGfMbPTA8ciKl9pLmNtNBYG10caICev3X2Ou7cIw/exec';
if (/^[\w-]{30,200}$/.test(deployment)) {
  const link = document.getElementById('go');
  link.href = 'https://script.google.com/macros/s/' + deployment + '/exec';
  link.textContent = 'เข้าสู่ระบบด้วย Google  →';
}
