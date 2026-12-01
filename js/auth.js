document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const usernameValue = document.getElementById('regUsername')?.value.trim() || '';
      const emailValue = document.getElementById('regEmail')?.value.trim() || '';

      if (!emailValue) {
        alert('Silakan masukkan email terlebih dahulu.');
        return;
      }

      localStorage.setItem('skm_is_logged_in', 'true');
      localStorage.setItem('skm_user_profile', JSON.stringify({
        namaDepan: usernameValue,
        namaBelakang: '',
        email: emailValue,
        telp: '',
        alamat: ''
      }));

      alert('Pendaftaran berhasil! Selamat datang di Sewa Kostum Malang.');
      window.location.href = 'beranda.html';
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = document.getElementById('loginEmail') || loginForm.querySelector('input[type="email"]');
      const emailValue = emailInput ? emailInput.value.trim() : '';

      if (!emailValue) {
        alert('Silakan masukkan email terlebih dahulu.');
        return;
      }

      const existingProfile = JSON.parse(localStorage.getItem('skm_user_profile') || 'null');
      const isSameAccount = existingProfile && existingProfile.email === emailValue;

      localStorage.setItem('skm_is_logged_in', 'true');
      localStorage.setItem('skm_user_profile', JSON.stringify({
        namaDepan: isSameAccount ? (existingProfile.namaDepan || '') : '',
        namaBelakang: isSameAccount ? (existingProfile.namaBelakang || '') : '',
        email: emailValue,
        telp: isSameAccount ? (existingProfile.telp || '') : '',
        alamat: isSameAccount ? (existingProfile.alamat || '') : ''
      }));

      alert('Berhasil masuk!');
      window.location.href = 'beranda.html';
    });
  }
});
