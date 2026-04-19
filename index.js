const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());

let daftarMenu = [
    { id: 1, nama: 'Nasi Goreng', harga: 10000, kategori: 'Makanan' },
    { id: 2, nama: 'Bubur Ayam', harga: 15000, kategori: 'Makanan' },
    { id: 3, nama: 'Sate Ayam', harga: 20000, kategori: 'Makanan' },
    { id: 4, nama: 'Es Teh', harga: 5000, kategori: 'Minuman' },
    { id: 5, nama: 'Es Jeruk', harga: 7000, kategori: 'Minuman' },
    { id: 6, nama: 'Es Kopi', harga: 10000, kategori: 'Minuman' }
];
let nextId = 7;

app.get('/', (req, res) => {
    res.json({
        pesan: 'Selamat datang di Kedai Selasar!',
        panduan: {
            'GET /menu': 'Lihat semua daftar menu',
            'GET /menu/:id': 'Lihat detail menu berdasarkan ID',
            'POST /menu': 'Tambah menu baru',
            'PUT /menu/:id': 'Update semua data menu berdasarkan ID',
            'PATCH /menu/:id': 'Update sebagian data menu berdasarkan ID',
            'DELETE /menu/:id': 'Menghapus menu berdasarkan ID'
        }
    });
});

app.get('/menu', (req, res) => {
    res.status(200).json({
        pesan: 'Berhasil mendapatkan daftar menu',
        jumlahMenu: daftarMenu.length,
        data: daftarMenu,
    });
});

app.get('/menu/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const menu = daftarMenu.find(item => item.id === id);
    if (!menu) {
        return res.status(404).json({ pesan: 'Menu tidak ditemukan' });
    }
    res.status(200).json({
        pesan: 'Berhasil mendapatkan detail menu',
        data: menu
    });
});

app.post('/menu', (req, res) => {
    const { nama, harga, kategori } = req.body;
    if (!nama || !harga || !kategori) {
        return res.status(400).json({
            pesan: 'Gagal! Pastikan semua field (nama, harga, kategori) diisi'
        });
    }
    const newMenu = { id: nextId++, nama, harga, kategori };
    daftarMenu.push(newMenu);
    res.status(201).json({
        pesan: 'Menu berhasil ditambahkan',
        data: newMenu
    });
});

app.put('/menu/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const menuIndex = daftarMenu.findIndex(item => item.id === id);
    if (menuIndex === -1) {
        return res.status(404).json({ pesan: 'Menu tidak ditemukan' });
    }
    const { nama, harga, kategori } = req.body;
    if (!nama || !harga || !kategori) {
        return res.status(400).json({
            pesan: 'Gagal! Pastikan semua field (nama, harga, kategori) diisi'
        });
    }
    daftarMenu[menuIndex] = { id, nama, harga, kategori };
    res.status(200).json({
        pesan: 'Menu berhasil diperbarui',
        data: daftarMenu[menuIndex]
    });
});

app.patch('/menu/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const menuIndex = daftarMenu.findIndex(item => item.id === id);
    if (menuIndex === -1) {
        return res.status(404).json({ pesan: 'Menu tidak ditemukan' });
    }
    const updates = req.body;
    if (Object.keys(updates).length === 0) { // ✅ tambah ( sebelum Object
        return res.status(400).json({
            pesan: 'Gagal! Pastikan setidaknya satu field (nama, harga, kategori) diisi untuk diperbarui'
        });
    }

    daftarMenu[menuIndex] = {
        ...daftarMenu[menuIndex],
        ...updates,
        id,
    };
    res.status(200).json({
        pesan: 'Menu berhasil diperbarui sebagian',
        data: daftarMenu[menuIndex]
    });
});

app.delete('/menu/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const menuIndex = daftarMenu.findIndex(item => item.id === id);
    if (menuIndex === -1) {
        return res.status(404).json({ pesan: 'Menu tidak ditemukan' });
    }
    const deletedMenu = daftarMenu.splice(menuIndex, 1)[0]; 
    res.status(200).json({
        pesan: 'Menu berhasil dihapus',
        data: deletedMenu
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan pada http://localhost:${PORT}`);
});