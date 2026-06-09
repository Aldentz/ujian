// Menunggu sampai seluruh halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    // Mengambil semua link menu pada navbar
    var menuLinks = document.querySelectorAll(".navbar a");

    // Memberikan efek scroll halus saat menu diklik
    menuLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            // Mengambil tujuan section dari atribut href
            var targetId = link.getAttribute("href");

            // Jika link bukan menuju section di halaman yang sama, biarkan pindah halaman biasa
            if (!targetId.startsWith("#")) {
                return;
            }

            var targetSection = document.querySelector(targetId);

            // Jika section ditemukan, halaman akan berpindah secara halus
            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Mengambil semua tombol Hubungi Kami
    var contactButtons = document.querySelectorAll(".button[href*='wa.me']");

    // Menampilkan pesan sederhana sebelum pengguna membuka WhatsApp
    contactButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            alert("Anda akan diarahkan ke WhatsApp admin Wisata Pekanbaru.");
        });
    });
});
