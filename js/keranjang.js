/* ==========================================================================
   FILE: js/keranjang.js
   KETERANGAN: Mengatur daftar item di Keranjang Sewa, pilih semua/hapus item,
               ubah jumlah/hari, dan lanjut ke halaman pembayaran.
   ========================================================================== */

const DEFAULT_CART_ITEMS = [
  { id: 101, nama: 'Kimono', harga: 35000, umur: 'Dewasa', kategori: 'Pakaian Adat', hari: 1, total: 35000, img: 'assets/pop-kimono.png', checked: false },
  { id: 102, nama: 'Prince', harga: 35000, umur: 'Anak', kategori: 'Profesi', hari: 1, total: 35000, img: 'assets/kostum-prince.png', checked: false },
  { id: 103, nama: 'Harry Potter', harga: 35000, umur: 'Anak', kategori: 'Halloween', hari: 1, total: 35000, img: 'assets/kostum-harry.png', checked: false }
];

let cartItems = [];

function loadCart() {
  const saved = localStorage.getItem('skm_cart');
  if (saved) {
    const parsed = JSON.parse(saved);
    cartItems = parsed.length > 0 ? parsed : [...DEFAULT_CART_ITEMS];
  } else {
    cartItems = [...DEFAULT_CART_ITEMS];
  }
}

function saveCart() {
  localStorage.setItem('skm_cart', JSON.stringify(cartItems));
}

function renderCart() {
  const listEl = document.getElementById('cartItemsList');
  const linesEl = document.getElementById('summaryLines');
  const totalEl = document.getElementById('summaryTotalBayar');
  const selectAllEl = document.getElementById('selectAllCart');

  if (cartItems.length === 0) {
    listEl.innerHTML = `<div class="cart-item-card"><p>Keranjang sewa masih kosong. Yuk pilih kostum di <a href="katalog.html" style="color:var(--brown-accent);font-weight:600;">Katalog</a>!</p></div>`;
    linesEl.innerHTML = '';
    totalEl.textContent = 'Rp. 0';
    return;
  }

  listEl.innerHTML = cartItems.map((item, idx) => `
    <div class="cart-item-card">
      <input type="checkbox" class="item-check" data-idx="${idx}" ${item.checked ? 'checked' : ''}>
      <div class="cart-item-img">
        <img src="${item.img}" alt="${item.nama}">
      </div>
      <div class="cart-item-meta">
        <h3>${item.nama}</h3>
        <div class="cart-item-price">Rp. ${Number(item.harga).toLocaleString('id-ID')}</div>
        <div class="cart-item-tags">
          <span class="cart-tag">${item.umur || 'Dewasa'}</span>
          <span class="cart-tag">${item.kategori || 'Kostum'}</span>
        </div>
        <span class="cart-status-pill">Stok tersedia/Terjaga</span>
      </div>
      <div class="cart-item-actions">
        <button type="button" class="btn-delete-one" onclick="deleteCartItem(${idx})" title="Hapus">
          <i class="fa-solid fa-trash"></i>
        </button>
        <div class="qty-box">
          <button type="button" onclick="changeQty(${idx}, -1)">-</button>
          <span>${item.hari || 1}</span>
          <button type="button" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');

  const checkedItems = cartItems.filter(i => i.checked);
  const activeSummaryItems = checkedItems.length > 0 ? checkedItems : cartItems;
  selectAllEl.checked = cartItems.length > 0 && cartItems.every(i => i.checked);

  linesEl.innerHTML = activeSummaryItems.map(item => {
    const subtotal = Number(item.harga) * Number(item.hari || 1);
    return `
      <div class="summary-line">
        <span>• ${item.nama}</span>
        <span class="val-green">Rp. ${subtotal.toLocaleString('id-ID')}</span>
      </div>
    `;
  }).join('');

  const grandTotal = activeSummaryItems.reduce((acc, item) => acc + (Number(item.harga) * Number(item.hari || 1)), 0);
  totalEl.textContent = `Rp. ${grandTotal.toLocaleString('id-ID')}`;

  document.querySelectorAll('.item-check').forEach(chk => {
    chk.addEventListener('change', (e) => {
      const i = parseInt(e.target.getAttribute('data-idx'), 10);
      cartItems[i].checked = e.target.checked;
      saveCart();
      renderCart();
    });
  });
}

function changeQty(idx, delta) {
  const nextVal = (cartItems[idx].hari || 1) + delta;
  if (nextVal >= 1) {
    cartItems[idx].hari = nextVal;
    cartItems[idx].total = cartItems[idx].harga * nextVal;
    saveCart();
    renderCart();
  }
}

function deleteCartItem(idx) {
  cartItems.splice(idx, 1);
  saveCart();
  renderCart();
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  renderCart();

  document.getElementById('selectAllCart').addEventListener('change', (e) => {
    cartItems.forEach(item => item.checked = e.target.checked);
    saveCart();
    renderCart();
  });

  document.getElementById('btnHapusTerpilih').addEventListener('click', () => {
    cartItems = cartItems.filter(item => !item.checked);
    saveCart();
    renderCart();
  });

  document.getElementById('btnLanjutBayar').addEventListener('click', () => {
    const selected = cartItems.filter(i => i.checked);
    const toPay = selected.length > 0 ? selected : cartItems;
    localStorage.setItem('skm_checkout_items', JSON.stringify(toPay));
    window.location.href = 'pembayaran.html';
  });
});