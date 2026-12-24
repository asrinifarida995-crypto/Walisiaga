// Beralih Antara Role Tab Mahasiswa & Admin
    function switchRole(role) {
      const tabMhs = document.getElementById('tabMahasiswa');
      const tabAdm = document.getElementById('tabAdmin');
      const secMhsLogin = document.getElementById('sectionMahasiswaLogin');
      const secMhsReg = document.getElementById('sectionMahasiswaRegister');
      const secAdmLogin = document.getElementById('sectionAdminLogin');

      if (role === 'mahasiswa') {
        tabMhs.classList.add('active');
        tabAdm.classList.remove('active');
        secMhsLogin.classList.remove('hidden');
        secMhsReg.classList.add('hidden');
        secAdmLogin.classList.add('hidden');
      } else {
        tabAdm.classList.add('active');
        tabMhs.classList.remove('active');
        secAdmLogin.classList.remove('hidden');
        secMhsLogin.classList.add('hidden');
        secMhsReg.classList.add('hidden');
      }
    }

    // Beralih Antara Login & Register Mahasiswa
    function toggleMahasiswaForm(mode) {
      const secMhsLogin = document.getElementById('sectionMahasiswaLogin');
      const secMhsReg = document.getElementById('sectionMahasiswaRegister');

      if (mode === 'register') {
        secMhsLogin.classList.add('hidden');
        secMhsReg.classList.remove('hidden');
      } else {
        secMhsReg.classList.add('hidden');
        secMhsLogin.classList.remove('hidden');
      }
    }

    // Kirim form ke server Node.js
async function kirim(form) {
  const res = await fetch(form.getAttribute('action'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(form)))
  });
  const data = await res.json().catch(() => ({}));
  alert(data.message || 'Terjadi kesalahan pada server.');
  if (!res.ok) return;
  if (data.redirect) window.location.href = data.redirect;
  else { form.reset(); toggleMahasiswaForm('login'); }
}

document.querySelectorAll('#authPortal form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    kirim(form).catch(() => alert('Tidak bisa terhubung ke server.'));
  });
});
document.querySelectorAll('[data-role]').forEach(el => el.addEventListener('click', () => switchRole(el.dataset.role)));
document.querySelectorAll('[data-form]').forEach(el => el.addEventListener('click', () => toggleMahasiswaForm(el.dataset.form)));
