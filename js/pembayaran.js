/* ==========================================================================
   FILE: js/pembayaran.js
   KETERANGAN: Mengatur tampilan ringkasan order pembayaran, upload bukti
               pembayaran, foto identitas/jaminan, & submit booking.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const saved = JSON.parse(localStorage.getItem('skm_checkout_items') || '[]');
  const firstItem = saved[0] || {
    nama: 'Racoon',
    ukuran: 'All Size',
    tanggal: '24-30 Sep 2026',
    total: 78000,
    img: 'assets/kostum-racoon.png'
  };

  document.getElementById('payItemImg').src = firstItem.img || 'assets/kostum-racoon.png';
  document.getElementById('payItemName').textContent = firstItem.nama;
  document.getElementById('payItemSub').innerHTML = `• ${firstItem.ukuran || 'All Size'}<br>• ${firstItem.tanggal || '24-30 Sep 2026'}`;
  document.getElementById('payItemTotal').textContent = `Rp. ${Number(firstItem.total).toLocaleString('id-ID')}`;

  const buktiInput = document.getElementById('buktiBayarFile');
  const idInput = document.getElementById('identitasFile');
  const statusEl = document.getElementById('uploadStatus');

  document.getElementById('btnUploadBukti').addEventListener('click', () => buktiInput.click());
  document.getElementById('btnUploadIdentitas').addEventListener('click', () => idInput.click());

  buktiInput.addEventListener('change', () => {
    if (buktiInput.files[0]) {
      statusEl.textContent = `Bukti pembayaran dipilih: ${buktiInput.files[0].name}`;
    }
  });

  idInput.addEventListener('change', () => {
    if (idInput.files[0]) {
      statusEl.textContent = `Foto identitas/jaminan dipilih: ${idInput.files[0].name}`;
    }
  });

  document.getElementById('btnChatAdminBayar').addEventListener('click', () => {
    openAdminChat(`Halo min, saya mau konfirmasi pembayaran kostum ${firstItem.nama}.`);
  });

  document.getElementById('btnKirimPembayaran').addEventListener('click', () => {
    alert('Data booking & pembayaran berhasil dikirim! Admin akan segera mengonfirmasi pesananmu.');
    window.location.href = 'profil-status.html';
  });
});