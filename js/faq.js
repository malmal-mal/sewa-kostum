/* ==========================================================================
   FILE: js/faq.js
   KETERANGAN: Mengatur buka-tutup (accordion turun ke bawah) pada setiap
               topik kebijakan sewa di halaman FAQ.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const triggers = document.querySelectorAll('.accordion-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.parentElement;
      item.classList.toggle('open');
    });
  });
});