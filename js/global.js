/* ==========================================================================
   FILE: js/global.js
   KETERANGAN: Mengatur Pop-up Notifikasi, Live Chat dengan Admin di dalam web,
               dan fitur pencarian cepat di navbar.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. POP-UP NOTIFIKASI
  const notifBtn = document.getElementById('notifBtn');
  const notifPopup = document.getElementById('notifPopup');
  const markReadBtn = document.getElementById('markAllRead');

  if (notifBtn && notifPopup) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPopup.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!notifPopup.contains(e.target) && e.target !== notifBtn) {
        notifPopup.classList.remove('show');
      }
    });
  }

  if (markReadBtn) {
    markReadBtn.addEventListener('click', () => {
      document.querySelectorAll('.notif-item').forEach(item => {
        item.classList.add('read');
      });
      const dot = document.querySelector('.notif-dot');
      if (dot) dot.style.display = 'none';
    });
  }

  // 2. WIDGET CHAT DENGAN ADMIN (LANGSUNG DI WEB)
  const chatToggle = document.getElementById('chatToggleBtn');
  const chatBox = document.getElementById('chatBox');
  const chatClose = document.getElementById('chatCloseBtn');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');

  if (chatToggle && chatBox) {
    chatToggle.addEventListener('click', () => {
      chatBox.classList.toggle('open');
    });
  }

  if (chatClose && chatBox) {
    chatClose.addEventListener('click', () => {
      chatBox.classList.remove('open');
    });
  }

  if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      // Tambah pesan user
      const userMsg = document.createElement('div');
      userMsg.className = 'msg user';
      userMsg.textContent = text;
      chatMessages.appendChild(userMsg);
      chatInput.value = '';
      chatMessages.scrollTop = chatMessages.scrollHeight;

      // Simulasi balasan otomatis admin
      setTimeout(() => {
        const adminMsg = document.createElement('div');
        adminMsg.className = 'msg admin';
        adminMsg.textContent = 'Halo kak! Terima kasih sudah menghubungi Sewa Kostum Malang. Admin akan segera mengecek ketersediaan kostum untuk kakak ya 😊';
        chatMessages.appendChild(adminMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 700);
    });
  }

  // 3. PENCARIAN DI NAVBAR -> ARAHKAN KE KATALOG
  const navSearchForm = document.getElementById('navSearchForm');
  if (navSearchForm) {
    navSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const keyword = navSearchForm.querySelector('input').value.trim();
      window.location.href = `katalog.html?search=${encodeURIComponent(keyword)}`;
    });
  }
});

// Fungsi bantu untuk membuka chat dari tombol "Chat dengan admin" di halaman lain
function openAdminChat(presetText = '') {
  const chatBox = document.getElementById('chatBox');
  const chatInput = document.getElementById('chatInput');
  if (chatBox) {
    chatBox.classList.add('open');
    if (presetText && chatInput) {
      chatInput.value = presetText;
      chatInput.focus();
    }
  }
}