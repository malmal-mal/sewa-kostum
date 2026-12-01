/* ==========================================================================
   FILE: js/global.js
   KETERANGAN: Mengatur Pop-up Notifikasi, Live Chat dengan Admin di dalam web,
               dan fitur pencarian cepat di navbar.
   ========================================================================== */

/* ==========================================================================
   SISTEM CEK LOGIN (GUEST VS USER) - js/global.js
   ========================================================================== */

function getCurrentUser() {
  const isLoggedIn = localStorage.getItem('skm_is_logged_in') === 'true';
  if (!isLoggedIn) return null;
  return JSON.parse(localStorage.getItem('skm_user_profile') || '{}');
}

function requireLogin(pesan = 'Silakan masuk atau daftar akun terlebih dahulu untuk melanjutkan!') {
  if (!getCurrentUser()) {
    alert(pesan);
    window.location.href = 'masuk.html';
    return false;
  }
  return true;
}

document.addEventListener('DOMContentLoaded', () => {
  const user = getCurrentUser();
  const currentPage = window.location.pathname.split('/').pop();

  // 1. Jika belum login tapi membuka halaman profil/keranjang/booking -> tendang ke masuk.html
  const protectedPages = [
    'profil-datadiri.html',
    'profil-riwayat.html',
    'profil-status.html',
    'keranjang.html',
    'pembayaran.html'
  ];

  if (!isLoggedIn && protectedPages.includes(currentPage)) {
    alert('Kamu belum masuk ke akun. Silakan masuk atau daftar terlebih dahulu.');
    window.location.href = 'masuk.html';
    return;
  }

  // 2. Ubah ikon profil di navbar sesuai status login
  const profileLinks = document.querySelectorAll('a[href*="profil"]');
  profileLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      if (!getCurrent()) {
        e.preventDefault();
        requireLogin('Silakan masuk untuk melihat profil dan riwayat pemesanan.');
      }
    });
  });

  // 3. Tombol Keluar (Logout)
  document.querySelectorAll('.btn-logout, a[href="berandaguest.html"]').forEach((btn) => {
    if (btn.textContent.toLowerCase().includes('keluar')) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('skm_is_logged_in');
        window.location.href = 'berandaguest.html';
      });
    }
  });
});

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

// Ubah area kanan navbar menjadi "Masuk/Daftar" jika belum login
const isLoggedIn = localStorage.getItem('skm_is_logged_in') === 'true';
const navActions = document.querySelector('.nav-actions');
if (!isLoggedIn && navActions) {
  navActions.innerHTML = `<a href="masuk.html" class="nav-auth-link">Masuk/Daftar</a>`;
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

      // Tambah pesan 
      const Msg = document.createElement('div');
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
