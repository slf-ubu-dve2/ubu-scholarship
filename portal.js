const deployment = 'REPLACE_WITH_DEPLOYMENT_ID';
if (/^[\w-]{30,200}$/.test(deployment)) {
  const link = document.getElementById('go');
  link.href = 'https://script.google.com/macros/s/' + deployment + '/exec';
  link.textContent = 'เข้าสู่ระบบด้วย Google  →';
}
