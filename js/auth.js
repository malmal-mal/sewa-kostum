/* ==========================================================================
   FILE: js/auth.js
   KETERANGAN: Mengatur submit form Daftar dan Masuk lalu mengarahkan ke
               Beranda Penyewa (beranda.html).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Pendaftaran berhasil! Selamat datang di Sewa Kostum Malang.');
      window.location.href = 'beranda.html';
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Berhasil masuk!');
      window.location.href = 'beranda.html';
    });
  }
});