/* ==========================================================================
   FILE: js/katalog.js
   KETERANGAN: Mengatur data kostum, dropdown Umur & Kategori yang membuka ke
               bawah saat diklik, tombol Terapkan/Reset, pencarian, & halaman.
   ========================================================================== */

const DATA_KOSTUM = [
  { id: 1, nama: 'Racoon', umur: 'Dewasa', kategori: 'Onesei', harga: 50000, img: 'assets/kostum-racoon.png' },
  { id: 2, nama: 'Biarawati', umur: 'Dewasa', kategori: 'Halloween', harga: 35000, img: 'assets/kostum-biarawati.png' },
  { id: 3, nama: 'Supergirl', umur: 'Anak', kategori: 'Halloween', harga: 50000, img: 'assets/kostum-supergirl.png' },
  { id: 4, nama: 'Belalang', umur: 'Anak', kategori: 'Onesei', harga: 50000, img: 'assets/kostum-belalang.png' },
  { id: 5, nama: 'Santa girl', umur: 'Dewasa', kategori: 'Halloween', harga: 35000, img: 'assets/kostum-santagirl.png' },
  { id: 6, nama: 'Spiderman', umur: 'Dewasa', kategori: 'Halloween', harga: 65000, img: 'assets/kostum-spiderman.png' },
  { id: 7, nama: 'Penyihir', umur: 'Dewasa', kategori: 'Halloween', harga: 50000, img: 'assets/kostum-penyihir.png' },
  { id: 8, nama: 'Vampire', umur: 'Dewasa', kategori: 'Halloween', harga: 50000, img: 'assets/kostum-vampire.png' },
  { id: 9, nama: 'Stitch', umur: 'Dewasa', kategori: 'Onesei', harga: 50000, img: 'assets/kostum-stitch.png' },
  { id: 10, nama: 'Harley quin', umur: 'Dewasa', kategori: 'Halloween', harga: 50000, img: 'assets/kostum-harley.png' },
  { id: 11, nama: 'Kebaya Jawa', umur: 'Dewasa', kategori: 'Pakaian Adat', harga: 50000, img: 'assets/kostum-kebaya.png' },
  { id: 12, nama: 'Kaktus', umur: 'Anak', kategori: 'Onesei', harga: 50000, img: 'assets/kostum-kaktus.png' },
  { id: 13, nama: 'Son Goku', umur: 'Anak', kategori: 'Anime', harga: 35000, img: 'assets/kostum-goku.png' },
  { id: 14, nama: 'Pelaut', umur: 'Anak', kategori: 'Profesi', harga: 50000, img: 'assets/kostum-pelaut.png' },
];

const OPSI_UMUR = ['Semua Umur', 'Anak', 'Dewasa'];
const OPSI_KATEGORI = ['Semua Kategori', 'Onesei', 'Halloween', 'Profesi', 'Anime', 'Pakaian Adat'];

let pendingUmur = '';
let pendingKategori = '';
let activeUmur = '';
let activeKategori = '';
let searchKeyword = '';
let currentPage = 1;
const ITEMS_PER_PAGE = 12;

function formatRupiah(angka) {
  return 'Rp. ' + angka.toLocaleString('id-ID') + '/Hari';
}

function renderDropdownOptions() {
  const umurMenu = document.getElementById('umurDropdownMenu');
  const katMenu = document.getElementById('kategoriDropdownMenu');

  umurMenu.innerHTML = OPSI_UMUR.map(opt => `
    <div class="filter-option ${pendingUmur === opt ? 'selected' : ''}" data-val="${opt}">
      <span>${opt}</span>
      ${pendingUmur === opt ? '<i class="fa-solid fa-check"></i>' : ''}
    </div>
  `).join('');

  katMenu.innerHTML = OPSI_KATEGORI.map(opt => `
    <div class="filter-option ${pendingKategori === opt ? 'selected' : ''}" data-val="${opt}">
      <span>${opt}</span>
      ${pendingKategori === opt ? '<i class="fa-solid fa-check"></i>' : ''}
    </div>
  `).join('');

  umurMenu.querySelectorAll('.filter-option').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = el.getAttribute('data-val');
      pendingUmur = (val === 'Semua Umur') ? '' : val;
      document.getElementById('umurSelectedText').textContent = pendingUmur || '';
      umurMenu.classList.remove('open');
      document.getElementById('umurTrigger').classList.remove('active');
      renderDropdownOptions();
    });
  });

  katMenu.querySelectorAll('.filter-option').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = el.getAttribute('data-val');
      pendingKategori = (val === 'Semua Kategori') ? '' : val;
      document.getElementById('kategoriSelectedText').textContent = pendingKategori || '';
      katMenu.classList.remove('open');
      document.getElementById('kategoriTrigger').classList.remove('active');
      renderDropdownOptions();
    });
  });
}

function getFilteredCostumes() {
  return DATA_KOSTUM.filter(item => {
    const matchUmur = !activeUmur || item.umur.toLowerCase() === activeUmur.toLowerCase();
    const matchKat = !activeKategori || item.kategori.toLowerCase() === activeKategori.toLowerCase();
    const matchSearch = !searchKeyword ||
      item.nama.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      item.kategori.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchUmur && matchKat && matchSearch;
  });
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const pagination = document.getElementById('pagination');
  const filtered = getFilteredCostumes();

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-catalog">
        <h3>Kostum tidak ditemukan</h3>
        <p>Coba ubah pilihan filter umur, kategori, atau kata kunci pencarian.</p>
      </div>
    `;
    pagination.innerHTML = '';
    return;
  }

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages) currentPage = 1;
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const slice = filtered.slice(start, start + ITEMS_PER_PAGE);

  grid.innerHTML = slice.map(item => `
    <div class="catalog-card" onclick="window.location.href='detail.html?kostum=${encodeURIComponent(item.nama)}'">
      <div class="catalog-img-slot">
        <img src="${item.img}" alt="${item.nama}">
      </div>
      <h3>${item.nama}</h3>
      <div class="catalog-tags">
        <span class="catalog-tag">${item.umur}</span>
        <span class="catalog-tag">${item.kategori}</span>
      </div>
      <div class="catalog-price">${formatRupiah(item.harga)}</div>
    </div>
  `).join('');

  let pageButtons = '';
  for (let i = 1; i <= totalPages; i++) {
    pageButtons += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }
  if (totalPages > 1) {
    pageButtons += `<button class="page-btn" onclick="goToPage(${currentPage < totalPages ? currentPage + 1 : 1})">&gt;</button>`;
  }
  pagination.innerHTML = pageButtons;
}

function goToPage(page) {
  currentPage = page;
  renderCatalog();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const katParam = params.get('kategori');
  const searchParam = params.get('search');

  if (katParam) {
    activeKategori = katParam;
    pendingKategori = katParam;
    document.getElementById('kategoriSelectedText').textContent = katParam;
  }
  if (searchParam) {
    searchKeyword = searchParam;
    const navInput = document.querySelector('#navSearchForm input');
    if (navInput) navInput.value = searchParam;
  }

  renderDropdownOptions();
  renderCatalog();

  const umurTrigger = document.getElementById('umurTrigger');
  const umurMenu = document.getElementById('umurDropdownMenu');
  const katTrigger = document.getElementById('kategoriTrigger');
  const katMenu = document.getElementById('kategoriDropdownMenu');

  umurTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    katMenu.classList.remove('open');
    katTrigger.classList.remove('active');
    umurMenu.classList.toggle('open');
    umurTrigger.classList.toggle('active');
  });

  katTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    umurMenu.classList.remove('open');
    umurTrigger.classList.remove('active');
    katMenu.classList.toggle('open');
    katTrigger.classList.toggle('active');
  });

  document.addEventListener('click', () => {
    umurMenu.classList.remove('open');
    katMenu.classList.remove('open');
    umurTrigger.classList.remove('active');
    katTrigger.classList.remove('active');
  });

  document.getElementById('btnTerapkan').addEventListener('click', () => {
    activeUmur = pendingUmur;
    activeKategori = pendingKategori;
    currentPage = 1;
    renderCatalog();
  });

  document.getElementById('btnReset').addEventListener('click', () => {
    pendingUmur = '';
    pendingKategori = '';
    activeUmur = '';
    activeKategori = '';
    searchKeyword = '';
    currentPage = 1;
    document.getElementById('umurSelectedText').textContent = '';
    document.getElementById('kategoriSelectedText').textContent = '';
    const navInput = document.querySelector('#navSearchForm input');
    if (navInput) navInput.value = '';
    renderDropdownOptions();
    renderCatalog();
  });
});
