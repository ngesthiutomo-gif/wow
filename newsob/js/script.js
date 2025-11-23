/**
 * PortalBerita Indonesia - Main JavaScript File
 * Berisi semua fungsi JavaScript yang diperlukan untuk website
 */

document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi Feather Icons - PENTING untuk menu hamburger
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
    
    // ==================== MENU HAMBURGER ====================
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.overlay');
    
    // Fungsi untuk membuka menu mobile
    function openMobileMenu() {
        if (mobileNav && overlay) {
            mobileNav.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Mencegah scrolling saat menu terbuka
        }
    }
    
    // Fungsi untuk menutup menu mobile
    function closeMobileMenu() {
        if (mobileNav && overlay) {
            mobileNav.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = ''; // Kembalikan scrolling
        }
    }
    
    // Event listeners untuk menu hamburger
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', openMobileMenu);
    }
    
    if (closeMenu) {
        closeMenu.addEventListener('click', closeMobileMenu);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeMobileMenu);
    }
    
    // Menutup menu saat link diklik
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-menu a');
    if (mobileNavLinks) {
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Jangan tutup menu jika link adalah dropdown atau memiliki submenu
                if (!this.getAttribute('data-toggle')) {
                    closeMobileMenu();
                }
            });
        });
    }
    
    // Menutup menu saat tombol ESC ditekan
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && mobileNav && mobileNav.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Menutup menu saat ukuran layar berubah ke desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992 && mobileNav && mobileNav.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // ==================== SEARCH BAR ====================
    const searchInput = document.querySelector('.search-bar input');
    const searchIcon = document.querySelector('.search-bar i');
    
    if (searchInput && searchIcon) {
        // Fungsi untuk melakukan pencarian
        function performSearch() {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                // Ganti dengan URL pencarian yang sesuai
                window.location.href = `search.html?q=${encodeURIComponent(searchTerm)}`;
            }
        }
        
        // Event listener untuk ikon search
        searchIcon.addEventListener('click', performSearch);
        
        // Event listener untuk Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // ==================== SMOOTH SCROLL ====================
    // Fungsi untuk smooth scrolling ke anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ==================== SCROLL TO TOP ====================
    // Tombol scroll to top (jika ada)
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    if (scrollToTopBtn) {
        // Menampilkan/menyembunyikan tombol berdasarkan scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });
        
        // Scroll ke atas saat tombol diklik
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ==================== FORM HANDLING ====================
    // Fungsi untuk handling form submission
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Cek apakah form memiliki kelas khusus untuk handling kustom
            if (!form.classList.contains('no-prevent')) {
                e.preventDefault();
                
                // Logika form submission bisa ditambahkan di sini
                // Misalnya: validasi, AJAX submission, dll.
                
                // Contoh: Tampilkan pesan sukses
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn ? submitBtn.textContent : '';
                
                if (submitBtn) {
                    submitBtn.textContent = 'Mengirim...';
                    submitBtn.disabled = true;
                    
                    // Simulasi pengiriman form
                    setTimeout(() => {
                        submitBtn.textContent = 'Terkirim!';
                        submitBtn.style.backgroundColor = '#28a745';
                        
                        // Reset form
                        setTimeout(() => {
                            form.reset();
                            submitBtn.textContent = originalText;
                            submitBtn.disabled = false;
                            submitBtn.style.backgroundColor = '';
                        }, 2000);
                    }, 1500);
                }
            }
        });
    });
    
    // ==================== LAZY LOADING IMAGES ====================
    // Fungsi untuk lazy loading gambar
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback untuk browser yang tidak mendukung IntersectionObserver
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
    
    // ==================== UTILITY FUNCTIONS ====================
    
    // Fungsi untuk menampilkan notifikasi
    window.showNotification = function(message, type = 'info') {
        // Buat elemen notifikasi
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Tambahkan ke body
        document.body.appendChild(notification);
        
        // Tampilkan dengan animasi
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hapus setelah 3 detik
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    };
    
    // Fungsi untuk format tanggal
    window.formatDate = function(date, format = 'short') {
        const options = {
            short: { day: 'numeric', month: 'short', year: 'numeric' },
            long: { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }
        };
        
        return new Date(date).toLocaleDateString('id-ID', options[format]);
    };
    
    // ==================== INITIALIZATION ====================
    console.log('PortalBerita Indonesia - JavaScript loaded successfully');
    
    // Tambahkan kode inisialisasi lainnya di sini
});

// ==================== GLOBAL EVENT LISTENERS ====================

// Event listener untuk error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Event listener untuk unhandled promise rejections
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
});