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

    // Mengatur tahun copyright secara otomatis
    var currentYear = document.querySelector("#current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Mengambil elemen yang akan diberi animasi saat scroll
    var revealElements = document.querySelectorAll(".section, .card, .contact-box, .detail-container");

    // Menambahkan class reveal pada elemen yang dipilih
    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    // Menampilkan elemen saat masuk ke area layar
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    // Mengamati setiap elemen yang akan dianimasikan
    revealElements.forEach(function (element) {
        observer.observe(element);
    });

    // Mengatur efek active menu sesuai section yang sedang terlihat
    var pageSections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", function () {
        var activeId = "";

        pageSections.forEach(function (section) {
            var sectionTop = section.offsetTop - 140;

            if (window.scrollY >= sectionTop) {
                activeId = section.getAttribute("id");
            }
        });

        menuLinks.forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + activeId) {
                link.classList.add("active");
            }
        });
    });

    // Menjalankan pengecekan active menu saat halaman pertama kali dibuka
    window.dispatchEvent(new Event("scroll"));

    // Mengambil semua tombol Hubungi Kami
    var contactButtons = document.querySelectorAll(".button[href*='wa.me']");

    // Menampilkan pesan sederhana sebelum pengguna membuka WhatsApp
    contactButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            alert("Anda akan diarahkan ke WhatsApp admin Wisata Pekanbaru.");
        });
    });
});
