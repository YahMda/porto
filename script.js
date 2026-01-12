// Ambil elemen yang dibutuhkan
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

// 1. Toggle Menu Hamburger (Mobile)
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// 2. Logic Scroll Spy (Active Link) & Sticky Header
window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 100; // Toleransi jarak 100px dari atas
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        // Jika posisi scroll saat ini berada di dalam area section ini
        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                // Hapus kelas active dari semua link
                links.classList.remove('active');
                
                // Tambahkan kelas active HANYA ke link yang href-nya sesuai id section
                let activeLink = document.querySelector('header nav a[href*=' + id + ']');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            });
        };
    });

    // Sticky Header (Efek background header saat discroll)
    let header = document.querySelector('header');
    header.classList.toggle('sticky', top > 100);

    // Tutup menu mobile jika user melakukan scroll
    if(navbar.classList.contains('active')){
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
};

// 3. Dark Mode Toggle
let themeToggle = document.querySelector('#theme-toggle');
let body = document.body;

// Cek Local Storage saat halaman dimuat (agar pilihan user tersimpan)
if(localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.classList.replace('bx-moon', 'bx-sun');
}

themeToggle.onclick = () => {
    body.classList.toggle('dark-mode');
    
    if(body.classList.contains('dark-mode')){
        themeToggle.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('theme', 'dark'); // Simpan ke memory browser
    } else {
        themeToggle.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('theme', 'light');
    }
};

// 4. Modal Logic (Popup Project)
let modal = document.getElementById("projectModal");
let closeModal = document.querySelector(".close-modal");

// Fungsi dipanggil dari HTML onclick
function openModal(title, desc, tech, link) {
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDesc").innerText = desc;
    document.getElementById("modalTech").innerText = tech;
    modal.style.display = "block";
}

// Tutup modal
if(closeModal) {
    closeModal.onclick = function() {
        modal.style.display = "none";
    }
}
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}