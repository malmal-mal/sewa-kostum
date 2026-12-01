/* ==========================================================================
   FILE: js/auth.js
   KETERANGAN: Mengatur proses Daftar (registerForm) dan Masuk (loginForm),
               serta menyimpan status login & data akun ke localStorage.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');

  // --- 1. PROSES DAFTAR (REGISTER) ---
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

  // --- 2. PROSES MASUK (LOGIN) ---
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Mengambil input email dari form masuk (mendukung id="loginEmail" atau input[type="email"])
      const emailInput = document.getElementById('loginEmail') || loginForm.querySelector('input[type="email"]');
      const emailValue = emailInput ? emailInput.value.trim() : '';

      if (!emailValue) {
        alert('Silakan masukkan email terlebih dahulu.');
        return;
      }

      // Jika email sama dengan akun yang pernah daftar sebelumnya, pertahankan datanya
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
