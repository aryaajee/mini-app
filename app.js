// Data utama
let daftarMenu = [];
let daftarPesanan = [];

// Ambil elemen dari HTML
const formMenu = document.getElementById('formMenu');
const inputNama = document.getElementById('nama');
const inputHarga = document.getElementById('harga');
const inputDeskripsi = document.getElementById('deskripsi');
const inputFoto = document.getElementById('foto');
const menuList = document.getElementById('menuList');
const orderList = document.getElementById('orderList');
const totalHarga = document.getElementById('totalHarga');

// Tambah menu baru
formMenu.addEventListener('submit', function (e) {
  e.preventDefault();
  const nama = inputNama.value.trim();
  const harga = parseInt(inputHarga.value);
  const deskripsi = inputDeskripsi.value.trim();
  const foto = inputFoto.value.trim() || 'https://via.placeholder.com/400x300?text=No+Image';

  if (!nama || isNaN(harga) || harga <= 0) {
    alert('Nama dan harga harus diisi dengan benar!');
    return;
  }

  const makanan = {
    id: Date.now(),
    nama,
    harga,
    deskripsi,
    foto,
  };

  daftarMenu.push(makanan);
  formMenu.reset();
  renderMenu();
});

// Tampilkan semua menu — pakai event listener bukan onclick
function renderMenu() {
  menuList.innerHTML = '';

  daftarMenu.forEach((makanan) => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow overflow-hidden flex flex-col transition hover:scale-105 hover:shadow-lg';
    card.innerHTML = `
      <img src="${makanan.foto}" alt="${makanan.nama}" class="w-full h-40 object-cover">
      <div class="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 class="text-lg font-semibold">${makanan.nama}</h3>
          <p class="text-gray-600 text-sm">${makanan.deskripsi || '-'}</p>
        </div>
        <div class="mt-3 flex justify-between items-center">
          <span class="text-blue-600 font-bold">Rp ${makanan.harga.toLocaleString()}</span>
          <button class="btn-pesan bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600" data-id="${makanan.id}">
            Pesan
          </button>
        </div>
      </div>
    `;
    menuList.appendChild(card);
  });

  // pasang event listener untuk semua tombol Pesan yang baru dibuat
  const tombolPesan = menuList.querySelectorAll('.btn-pesan');
  tombolPesan.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-id'));
      tambahPesanan(id);
    });
  });
}

// Tambah ke daftar pesanan dengan handling quantity
function tambahPesanan(id) {
  const item = daftarMenu.find((m) => m.id === id);
  if (!item) return;

  const found = daftarPesanan.find(p => p.id === id);
  if (found) {
    found.jumlah += 1;
  } else {
    daftarPesanan.push({ ...item, jumlah: 1 });
  }
  renderPesanan();
}

// Tampilkan daftar pesanan + kontrol jumlah & hapus
function renderPesanan() {
  orderList.innerHTML = '';
  let total = 0;

  daftarPesanan.forEach((p, index) => {
    const li = document.createElement('li');
    li.className = 'py-2 flex justify-between items-center';
    li.innerHTML = `
      <div>
        <p class="font-semibold">${p.nama}</p>
        <p class="text-sm text-gray-500">Rp ${p.harga.toLocaleString()} × ${p.jumlah}</p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn-dec bg-yellow-400 text-white px-2 py-1 rounded" data-index="${index}">-</button>
        <button class="btn-inc bg-yellow-400 text-white px-2 py-1 rounded" data-index="${index}">+</button>
        <button class="btn-del bg-red-500 text-white px-2 py-1 rounded" data-index="${index}">Hapus</button>
      </div>
    `;
    orderList.appendChild(li);

    total += p.harga * p.jumlah;
  });

  // pasang event listener untuk tombol di orderList
  orderList.querySelectorAll('.btn-inc').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-index'));
      ubahJumlah(idx, 1);
    });
  });
  orderList.querySelectorAll('.btn-dec').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-index'));
      ubahJumlah(idx, -1);
    });
  });
  orderList.querySelectorAll('.btn-del').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-index'));
      hapusPesanan(idx);
    });
  });

  totalHarga.textContent = total > 0 ? `Total: Rp ${total.toLocaleString()}` : '';
}

function hapusPesanan(index) {
  daftarPesanan.splice(index, 1);
  renderPesanan();
}

function ubahJumlah(index, delta) {
  const item = daftarPesanan[index];
  if (!item) return;
  item.jumlah += delta;
  if (item.jumlah <= 0) {
    hapusPesanan(index);
  } else {
    renderPesanan();
  }
}
