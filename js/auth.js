/* ==========================================================================
   FILE: js/auth.js
   KETERANGAN: Mengatur submit form Daftar dan Masuk lalu mengarahkan ke
               Beranda Penyewa (beranda.html).
   ========================================================================== */
/* ==========================================================================
   FILE: js/auth.js
   KETERANGAN: Menangani proses Masuk & Daftar akun, menyimpan status login
               dan data profil awal (termasuk email) ke localStorage.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // --- PROSES MASUK (LOGIN) ---
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = document.getElementById('loginEmail');
      const emailValue = emailInput ? emailInput.value.trim() : '';

      if (!emailValue) {
        alert('Silakan masukkan email terlebih dahulu.');
        return;
      }

      // Cek apakah akun dengan email ini sudah pernah menyimpan profil sebelumnya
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

      window.location.href = 'beranda.html';
    });
  }

  // --- PROSES DAFTAR (REGISTER) ---
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const namaDepanValue = document.getElementById('daftarNamaDepan')?.value.trim() || '';
      const namaBelakangValue = document.getElementById('daftarNamaBelakang')?.value.trim() || '';
      const emailValue = document.getElementById('daftarEmail')?.value.trim() || '';

      if (!emailValue) {
        alert('Silakan masukkan email terlebih dahulu.');
        return;
      }

      localStorage.setItem('skm_is_logged_in', 'true');
      localStorage.setItem('skm_user_profile', JSON.stringify({
        namaDepan: namaDepanValue,
        namaBelakang: namaBelakangValue,
        email: emailValue,
        telp: '',
        alamat: ''
      }));

      window.location.href = 'beranda.html';
    });
  }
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
