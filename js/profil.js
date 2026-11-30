/* ==========================================================================
   FILE: js/profil.js
   KETERANGAN: Logika halaman Profil (Data Diri + ubah foto profil,
               Status Penyewaan, Riwayat Penyewaan, & tombol Sewa Ulang).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const avatarContainer = document.getElementById('avatarContainer');
  const avatarEditBtn = document.getElementById('avatarEditBtn');
  const avatarInput = document.getElementById('avatarInput');
  const avatarPreview = document.getElementById('avatarPreview');
  const dataDiriForm = document.getElementById('dataDiriForm');

  // 1. Muat foto profil & data diri yang tersimpan di localStorage
  const savedAvatar = localStorage.getItem('skm_user_avatar');
  if (savedAvatar && avatarPreview) {
    avatarPreview.src = savedAvatar;
  }

  const savedProfile = JSON.parse(localStorage.getItem('skm_user_profile') || 'null');
  if (savedProfile && dataDiriForm) {
    const namaDepan = document.getElementById('namaDepan');
    const namaBelakang = document.getElementById('namaBelakang');
    const profilEmail = document.getElementById('profilEmail');
    const profilTelp = document.getElementById('profilTelp');
    const profilAlamat = document.getElementById('profilAlamat');

    if (namaDepan && savedProfile.namaDepan) namaDepan.value = savedProfile.namaDepan;
    if (namaBelakang && savedProfile.namaBelakang) namaBelakang.value = savedProfile.namaBelakang;
    if (profilEmail && savedProfile.email) profilEmail.value = savedProfile.email;
    if (profilTelp && savedProfile.telp) profilTelp.value = savedProfile.telp;
    if (profilAlamat && savedProfile.alamat) profilAlamat.value = savedProfile.alamat;
  }

  // 2. Buka pemilih file saat foto profil atau ikon pensil diklik
  function bukaPemilihFoto(e) {
    if (e) e.stopPropagation();
    if (avatarInput) {
      avatarInput.value = '';
      avatarInput.click();
    }
  }

  if (avatarContainer) {
    avatarContainer.addEventListener('click', bukaPemilihFoto);
  }

  if (avatarEditBtn) {
    avatarEditBtn.addEventListener('click', bukaPemilihFoto);
  }

  // 3. Tampilkan preview foto & simpan ke localStorage saat file dipilih
  if (avatarInput) {
    avatarInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const hasilGambar = event.target.result;
        if (avatarPreview) {
          avatarPreview.src = hasilGambar;
        }
        localStorage.setItem('skm_user_avatar', hasilGambar);
      };
      reader.readAsDataURL(file);
    });
  }

  // 4. Simpan data diri saat tombol "Tetapkan" ditekan
  if (dataDiriForm) {
    dataDiriForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const profileData = {
        namaDepan: document.getElementById('namaDepan')?.value.trim() || '',
        namaBelakang: document.getElementById('namaBelakang')?.value.trim() || '',
        email: document.getElementById('profilEmail')?.value.trim() || '',
        telp: document.getElementById('profilTelp')?.value.trim() || '',
        alamat: document.getElementById('profilAlamat')?.value.trim() || ''
      };
      localStorage.setItem('skm_user_profile', JSON.stringify(profileData));
      alert('Foto profil & data diri berhasil ditetapkan!');
    });
  }
});

function sewaUlang(namaKostum) {
  window.location.href = `detail.html?kostum=${encodeURIComponent(namaKostum)}`;
}