// Nama: Haidar Atqiya Rahman
// NIM: 2410511
// Kelas: 4C

// A1
// const btnPesan = document.querySelector('.banner-buttons');
const btnPesan = document.querySelector('.banner-btn'); // salah mengselektor kelas

btnPesan.addEventListener('click', function (e) {
    e.preventDefault();
    alert('Promo aktif! Ongkir gratis untuk pesanan pertama Anda.');
});


// A2
// const judulBanner = document.getElementById('promo-heading');
const judulBanner = document.querySelector('.banner-text h2'); // salah mengselektor kelas

judulBanner.innerText = "🎉 Promo Spesial Hari Ini!";

// A3
// const cards = document.querySelectorAll('.restaurant-cards');
const cards = document.querySelectorAll('.restaurant-card'); // salah mengselektor kelas

let total = 0;
for (let i = 0; i < cards.length; i++) { // salah operator yang seharusnya <
    total++;
}

console.log('Jumlah restoran: ' + total);


// =============================================================================================

// B1
const category_all = document.querySelectorAll('.category-item');
category_all.forEach(function (category) {
    category.addEventListener('click', function (e) {
        e.preventDefault;
        category_all.forEach(function (categories) {
            categories.classList.remove('active');
        })
        category.classList.add('active');
    })
});

// B2
const search_input = document.querySelector('.search-input');
const restaurant_cards = document.querySelectorAll('.restaurant-card');
search_input.addEventListener('input', function (e) {
    e.preventDefault;
    let key = search_input.value.toLowerCase();
    restaurant_cards.forEach(function (restaurant_card) {
        restaurant = restaurant_card.innerText.toLowerCase();
        if (restaurant.includes(key)) {
            restaurant_card.style.display = '';
        } else {
            restaurant_card.style.display = 'none';
        }
    });

});

// B3
const btn_submit = document.getElementById('btn-kirim-ulasan');
const nama_reviewer = document.getElementById('nama-reviewer');
const isi_ulasan = document.getElementById('isi-ulasan');
const pesan_ulasan = document.getElementById('pesan-ulasan');

btn_submit.addEventListener('click', function (e) {
    e.preventDefault;

    if (nama_reviewer.value == "") {
        pesan_ulasan.style.color = "#ef4444";
        pesan_ulasan.innerHTML = "Nama tidak boleh kosong!";
    } else if (isi_ulasan.value == "") {
        pesan_ulasan.style.color = "#ef4444";
        pesan_ulasan.innerHTML = "Ulasan tidak boleh kosong!";
    } else if (isi_ulasan.value.length < 10) {
        pesan_ulasan.style.color = "#f97316";
        pesan_ulasan.innerHTML = "Ulasan terlalu singkat! Minimal 10 karakter";
    } else {
        pesan_ulasan.style.color = "#22c55e";
        pesan_ulasan.innerHTML = "Terima kasih " + nama_reviewer.value + "! Ulasanmu telah dikirim";
        nama_reviewer.value = "";
        isi_ulasan.value = ""
    }

});
