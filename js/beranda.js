/* ==========================================================================
   FILE: js/beranda.js
   KETERANGAN: Interaktivitas untuk halaman Beranda Guest dan Beranda Penyewa
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Klik kartu kostum mengarah ke halaman detail kostum dengan parameter nama
  const cards = document.querySelectorAll('.costume-card, .popular-card');
  cards.forEach((card) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const name = card.getAttribute('data-name') || 'Racoon';
      window.location.href = `detail.html?kostum=${encodeURIComponent(name)}`;
    });
  });

  // Toggle buka/tutup item FAQ di Beranda
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (item) {
        item.classList.toggle('open');
      }
    });
  });
});
