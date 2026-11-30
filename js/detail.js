/* ==========================================================================
   FILE: js/detail.js
   KETERANGAN: Mengatur pemilihan kostum, kalender tanggal sewa, durasi hari,
               perhitungan otomatis biaya, tambah ke keranjang, & sewa langsung.
   ========================================================================== */

const KOSTUM_DETAIL_DB = {
  'Racoon': { nama: 'Racoon', harga: 50000, umur: 'Dewasa', kategori: 'Onesei', ukuran: 'All Size (Max BB 50kg TB 175cm)', img: 'assets/kostum-racoon.png' },
  'Stitch Blue': { nama: 'Stitch Blue', harga: 35000, umur: 'Dewasa', kategori: 'Onesei', ukuran: 'All Size Dewasa', img: 'assets/kostum-stitch.png' },
  'Pirates': { nama: 'Pirates', harga: 50000, umur: 'Dewasa', kategori: 'Halloween', ukuran: 'All Size Dewasa', img: 'assets/kostum-pirates.png' },
  'Son Goku': { nama: 'Son Goku', harga: 35000, umur: 'Anak', kategori: 'Anime', ukuran: 'All Size Anak (TK - SD)', img: 'assets/kostum-goku.png' },
  'Pelaut': { nama: 'Pelaut', harga: 50000, umur: 'Anak', kategori: 'Profesi', ukuran: 'All Size Anak (TK - SD)', img: 'assets/kostum-pelaut.png' },
  'Kimono': { nama: 'Kimono', harga: 35000, umur: 'Dewasa', kategori: 'Pakaian Adat', ukuran: 'All Size Dewasa', img: 'assets/pop-kimono.png' },
  'Nurse': { nama: 'Nurse', harga: 35000, umur: 'Dewasa', kategori: 'Profesi', ukuran: 'All Size Dewasa', img: 'assets/pop-nurse.png' }
};

let selectedCostume = KOSTUM_DETAIL_DB['Racoon'];
let durationDays = 1;
let startDay = 24;
const BULAN_NAMA = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
let calMonth = 8; // Sep
let calYear = 2026;

function formatRp(num) {
  return 'Rp. ' + num.toLocaleString('id-ID');
}

function updateSummary() {
  const endDay = startDay + durationDays - 1;
  const totalBiaya = selectedCostume.harga * durationDays;

  document.getElementById('jadwalTerpilih').textContent = `${startDay} ${BULAN_NAMA[calMonth]} ${calYear}`;
  document.getElementById('durasiAngka').textContent = durationDays;
  document.getElementById('ringkasanItemNama').textContent = `1 x ${selectedCostume.nama} (${selectedCostume.ukuran.split(' ')[0]} ${selectedCostume.ukuran.split(' ')[1] || ''})`;
  document.getElementById('ringkasanDurasi').textContent = `Durasi ${durationDays} Hari (${startDay}-${endDay} ${BULAN_NAMA[calMonth]})`;
  document.getElementById('totalBiayaSewa').textContent = formatRp(totalBiaya);
  renderCalendar();
}

function renderCalendar() {
  document.getElementById('calMonthLabel').textContent = `${BULAN_NAMA[calMonth]}   ${calYear}`;
  const grid = document.getElementById('calDaysGrid');
  const daysInMonth = 30;
  const endDay = startDay + durationDays - 1;

  let html = '';
  for (let d = 1; d <= daysInMonth; d++) {
    let cls = 'cal-day';
    if (d === startDay) cls += ' selected';
    else if (d > startDay && d <= endDay) cls += ' in-range';
    html += `<div class="${cls}" data-day="${d}">${d}</div>`;
  }
  grid.innerHTML = html;

  grid.querySelectorAll('.cal-day').forEach(el => {
    el.addEventListener('click', () => {
      startDay = parseInt(el.getAttribute('data-day'), 10);
      updateSummary();
    });
  });
}

function buildBookingPayload() {
  const endDay = startDay + durationDays - 1;
  return {
    id: Date.now(),
    nama: selectedCostume.nama,
    harga: selectedCostume.harga,
    umur: selectedCostume.umur,
    kategori: selectedCostume.kategori,
    ukuran: selectedCostume.ukuran,
    img: selectedCostume.img,
    hari: durationDays,
    tanggal: `${startDay}-${endDay} ${BULAN_NAMA[calMonth]} ${calYear}`,
    total: selectedCostume.harga * durationDays
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const namaParam = params.get('kostum');

  if (namaParam && KOSTUM_DETAIL_DB[namaParam]) {
    selectedCostume = KOSTUM_DETAIL_DB[namaParam];
  } else if (namaParam) {
    selectedCostume = {
      nama: namaParam,
      harga: 50000,
      umur: 'Dewasa',
      kategori: 'Kostum',
      ukuran: 'All Size (Max BB 50kg TB 175cm)',
      img: `assets/kostum-${namaParam.toLowerCase().replace(/\s+/g, '-')}.png`
    };
  }

  document.getElementById('detailNama').textContent = selectedCostume.nama;
  document.getElementById('detailHarga').textContent = `${formatRp(selectedCostume.harga)} /Hari`;
  document.getElementById('detailUmur').textContent = selectedCostume.umur;
  document.getElementById('detailKategori').textContent = selectedCostume.kategori;
  document.getElementById('detailUkuran').textContent = selectedCostume.ukuran;
  document.getElementById('detailFoto').src = selectedCostume.img;
  document.getElementById('detailFoto').alt = selectedCostume.nama;

  document.getElementById('btnMinusHari').addEventListener('click', () => {
    if (durationDays > 1) {
      durationDays--;
      updateSummary();
    }
  });

  document.getElementById('btnPlusHari').addEventListener('click', () => {
    durationDays++;
    updateSummary();
  });

  document.getElementById('prevMonth').addEventListener('click', () => {
    calMonth = (calMonth + 11) % 12;
    updateSummary();
  });

  document.getElementById('nextMonth').addEventListener('click', () => {
    calMonth = (calMonth + 1) % 12;
    updateSummary();
  });

  document.getElementById('btnAddCart').addEventListener('click', () => {
    const cart = JSON.parse(localStorage.getItem('skm_cart') || '[]');
    cart.push(buildBookingPayload());
    localStorage.setItem('skm_cart', JSON.stringify(cart));
    alert(`${selectedCostume.nama} berhasil ditambahkan ke Keranjang Sewa!`);
  });

  document.getElementById('btnRentNow').addEventListener('click', () => {
    const item = buildBookingPayload();
    localStorage.setItem('skm_checkout_items', JSON.stringify([item]));
    window.location.href = 'pembayaran.html';
  });

  updateSummary();
});