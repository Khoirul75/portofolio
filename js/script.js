/**
 * PORTOFOLIO PRIBADI - KHOIRUL ANAM
 * Skrip Utama (Vanilla JavaScript)
 * Fitur:
 * 1. Manajemen Mode Terang / Gelap (Light / Dark Theme) & localStorage
 * 2. Sticky Navbar & Scroll Spy (Indikator Menu Aktif)
 * 3. Navigasi Mobile (Hamburger Menu) & Penutupan Otomatis
 * 4. Navigasi Halus (Smooth Scrolling) dengan Kompensasi Header
 * 5. Efek Kemunculan Halus (Reveal on Scroll via Intersection Observer)
 * 6. Validasi Formulir Kontak Bahasa Indonesia
 * 7. Tombol Kembali ke Atas (Back to Top)
 * 8. Modal Interaktif Pratinjau Rincian Proyek
 * 9. Penanganan Unduh CV & Tombol Aksi
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. INISIALISASI IKON (DENGAN DUKUNGAN OFFLINE FALLBACK)
  // =========================================================================
  const svgIconsFallback = {
    'moon': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    'sun': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    'arrow-right': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    'download': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    'github': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    'linkedin': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    'mail': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    'phone': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    'map-pin': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    'graduation-cap': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    'code-2': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>',
    'layers': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.5-9.42 4.3a2 2 0 0 1-1.66 0L2 12.5"/><path d="m22 17.5-9.42 4.3a2 2 0 0 1-1.66 0L2 17.5"/></svg>',
    'database': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>',
    'wrench': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    'server': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',
    'layout-grid': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
    'zoom-in': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/></svg>',
    'check-circle-2': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    'external-link': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    'briefcase': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    'award': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    'badge-check': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>',
    'languages': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>',
    'trending-up': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    'send': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    'arrow-up': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>',
    'chevron-left': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    'chevron-right': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    'x': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
  };

  const initLucide = () => {
    if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
      try {
        lucide.createIcons();
        return;
      } catch (err) {
        console.warn('Lucide CDN error, using offline SVG fallback', err);
      }
    }
    // Fallback injeksi SVG murni
    document.querySelectorAll('[data-lucide]').forEach(iconEl => {
      const iconName = iconEl.getAttribute('data-lucide');
      if (svgIconsFallback[iconName]) {
        iconEl.innerHTML = svgIconsFallback[iconName];
      }
    });
  };
  initLucide();


  // =========================================================================
  // 2. MANAJEMEN TEMA (LIGHT / DARK MODE) & LOCALSTORAGE
  // =========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;
  const THEME_STORAGE_KEY = 'khoirul_portfolio_theme';

  // Periksa preferensi tersimpan atau preferensi sistem operasi
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    // Cek preferensi sistem
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  };

  const applyTheme = (theme) => {
    htmlRoot.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    initLucide();
  };

  // Terapkan tema awal
  applyTheme(getPreferredTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  }


  // =========================================================================
  // 3. STICKY NAVBAR & TOMBOL KEMBALI KE ATAS (BACK TO TOP)
  // =========================================================================
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('back-to-top');

  const handleScrollEvents = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Sticky Header
    if (header) {
      if (scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Tombol Kembali ke Atas
    if (backToTopBtn) {
      if (scrollY > 350) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  };

  window.addEventListener('scroll', handleScrollEvents, { passive: true });
  handleScrollEvents(); // Panggil saat awal render

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  // =========================================================================
  // 4. HAMBURGER MENU (NAVIGASI SELULER / MOBILE)
  // =========================================================================
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMobileMenu = () => {
    if (navMenu && navToggle) {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Tutup saat link diklik
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Tutup saat klik di luar navbar
    document.addEventListener('click', (e) => {
      if (header && !header.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Tutup saat tombol Escape ditekan
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMobileMenu();
      }
    });
  }


  // =========================================================================
  // 5. SMOOTH SCROLLING & INDIKATOR MENU AKTIF (SCROLL SPY)
  // =========================================================================
  const sections = document.querySelectorAll('section[id]');

  const updateActiveNavLink = () => {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const headerHeight = header ? header.offsetHeight : 76;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 80;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();


  // =========================================================================
  // 6. ANIMASI REVEAL ELEMEN SAAT SCROLL (INTERSECTION OBSERVER)
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback untuk browser lawas tanpa IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
  }


  // =========================================================================
  // 7. PENANGANAN GAMBAR PROYEK PORTRAIT / APLIKASI MOBILE
  // =========================================================================
  document.querySelectorAll('.project-img').forEach(img => {
    const handleOrientation = () => {
      if (img.naturalHeight > img.naturalWidth * 1.15) {
        const box = img.closest('.project-image-box');
        if (box) {
          box.classList.add('project-portrait-box');
          img.classList.add('project-img-portrait');
          if (!box.querySelector('.project-portrait-backdrop')) {
            const backdrop = document.createElement('div');
            backdrop.className = 'project-portrait-backdrop';
            backdrop.style.backgroundImage = `url('${img.src}')`;
            backdrop.setAttribute('aria-hidden', 'true');
            box.insertBefore(backdrop, box.firstChild);
          }
        }
      }
    };

    if (img.complete) {
      handleOrientation();
    } else {
      img.addEventListener('load', handleOrientation);
    }
  });


  // =========================================================================
  // 8. MODAL PRATINJAU RINCIAN PROYEK & CAROUSEL MULTI-SCREENSHOT
  // =========================================================================
  const projectData = {
    inventory: {
      title: 'Sistem Manajemen Inventory Warung Kaos',
      images: [
        {
          src: 'assets/images/project-inventory.png',
          caption: 'Halaman Login Aplikasi'
        },
        {
          src: 'assets/images/project-inventory-2.png',
          caption: 'Dashboard Admin & Ringkasan Perputaran Stok'
        },
        {
          src: 'assets/images/project-inventory-3.png',
          caption: 'Manajemen Master Data Produk, dan Kategori'
        },
        {
          src: 'assets/images/project-inventory-4.png',
          caption: 'Laporan Rekapitulasi Inventory & Analisis Stok'
        }
      ],
      description: 'Aplikasi manajemen inventory berbasis web yang dikembangkan secara komprehensif untuk mendigitalisasi proses pencatatan stok dan transaksi logistik di Warung Kaos. Sistem ini menghilangkan proses manual pembukuan sehingga meningkatkan akurasi data stok dan meminimalkan kesalahan selisih barang.',
      features: [
        'Dashboard Admin & Analisis Ringkas',
        'Manajemen Master Data Produk & Kategori',
        'Pengelolaan Stok Masuk (Restock)',
        'Pengelolaan Stok Keluar & Retur',
        'Laporan Inventory & Ekspor Data',
        'Pengelolaan Hak Akses & Akun Admin'
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML5/CSS3'],
      statusNotice: 'Proyek ini dikembangkan selama program magang di Studio Web dan digunakan untuk kebutuhan operasional Warung Kaos.'
    },
    dashboard: {
      title: 'Website Rental PlayStation Fahmy Netgame',
      images: [
        {
          src: 'assets/images/project-2.png',
          caption: 'Halaman utama website'
        },
        {
          src: 'assets/images/project-2-2.png',
          caption: 'Halaman Billing Otomatis & Pemantauan Status Unit PS'
        },
        {
          src: 'assets/images/project-2-3.png',
          caption: 'Pengelolaan Master Unit PlayStation & Tarif Rental'
        },
        {
          src: 'assets/images/project-2-4.png',
          caption: 'Halaman Dashboard admin'
        }
      ],
      description: 'Aplikasi rental PlayStation berbasis web yang dikembangkan untuk membantu operasional bisnis di Fahmy Netgame. Sistem ini mengotomatiskan pencatatan durasi rental PlayStation, pemantauan ketersediaan unit konsol secara real-time, pencatatan transaksi sewa.',
      features: [
        'Dashboard Admin & Billing Sewa Otomatis',
        'Pengelolaan Master Data Unit PlayStation & Tarif',
        'Pemantauan Status Ketersediaan Unit Real-time',
        'Pencatatan Transaksi Sewa & Riwayat Pelanggan',
        'Pengelolaan Hak Akses & Akun Kasir'
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML5/CSS3'],
      statusNotice: 'Proyek pengembangan sistem informasi manajemen rental PlayStation untuk digitalisasi operasional di Fahmy Netgame.'
    },
    portal: {
      title: 'Aplikasi Pencatatan Keuangan Pribadi',
      isPortrait: true,
      images: [
        {
          src: 'assets/images/project-3.png',
          caption: 'Tampilan Utama Ringkasan Saldo & Arus Kas Keuangan'
        },
        {
          src: 'assets/images/project-3-2.png',
          caption: 'Visualisasi Grafik Statistik Arus Keuangan Bulanan'
        },
        {
          src: 'assets/images/project-3-3.png',
          caption: 'Formulir Tambah Transaksi Pemasukan & Pengeluaran'
        },
        {
          src: 'assets/images/project-3-4.png',
          caption: 'Formulir Tambah Transaksi Pemasukan & Pengeluaran'
        }
      ],
      description: 'Aplikasi pencatatan keuangan berbasis mobile Android yang dikembangkan untuk mempermudah pengguna dalam mencatat dan mengawasi arus keuangan harian. Aplikasi ini membantu pengguna merekam setiap pemasukan dan pengeluaran, mengelompokkan pos anggaran, serta menyajikan ringkasan saldo keuangan secara lebih efektif dan terstruktur.',
      features: [
        'Pencatatan Transaksi Pemasukan & Pengeluaran',
        'Kategorisasi Pos Anggaran Kustom',
        'Visualisasi Ringkasan & Grafik Finansial',
        'Pelacakan Riwayat Saldo Real-time',
        'Penyimpanan Database Lokal Cepat (SQLite)',
        'Antarmuka Responsif Berbasis Material Design'
      ],
      technologies: ['Java', 'Android Studio', 'SQLite', 'XML', 'Material Design', 'Android SDK'],
      statusNotice: 'Proyek pengembangan aplikasi native Android untuk solusi pencatatan dan manajemen finansial personal yang dibangun dengan bahasa Java.'
    }
  };

  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalBodyContent = document.getElementById('modal-body-content');

  // Variabel controller carousel yang aktif
  let activeCarousel = null;

  const initModalCarousel = (images, isPortrait) => {
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const currentIndexEl = document.getElementById('carousel-current-index');
    const captionEl = document.getElementById('carousel-caption');
    const dotBtns = document.querySelectorAll('.carousel-dot-btn');

    if (!track) return null;

    let currentIndex = 0;
    const total = images.length;

    const setSlide = (index) => {
      currentIndex = (index + total) % total;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      if (currentIndexEl) {
        currentIndexEl.textContent = currentIndex + 1;
      }

      if (captionEl && images[currentIndex]) {
        captionEl.textContent = images[currentIndex].caption;
      }

      dotBtns.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setSlide(currentIndex + 1);
      });
    }

    dotBtns.forEach(dot => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const slideIdx = parseInt(dot.getAttribute('data-slide'), 10);
        if (!isNaN(slideIdx)) {
          setSlide(slideIdx);
        }
      });
    });

    // Dukungan Gestur Sentuh (Touch Swipe) pada Mobile
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diffX = touchStartX - touchEndX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          setSlide(currentIndex + 1); // Geser ke kiri -> lanjut
        } else {
          setSlide(currentIndex - 1); // Geser ke kanan -> mundur
        }
      }
    }, { passive: true });

    return {
      next: () => setSlide(currentIndex + 1),
      prev: () => setSlide(currentIndex - 1)
    };
  };

  const openProjectModal = (projectId) => {
    const data = projectData[projectId];
    if (!data || !projectModal || !modalBodyContent) return;

    // Pastikan daftar gambar memiliki minimal 1 gambar
    const imageList = data.images && data.images.length > 0
      ? data.images
      : [{ src: data.image || '', caption: data.title }];

    const isPortrait = Boolean(data.isPortrait);

    // Bangun elemen carousel HTML lengkap
    const carouselMarkup = `
      <div class="modal-carousel-container ${isPortrait ? 'carousel-portrait-mode' : ''}" id="modal-carousel">
        <div class="carousel-badge-counter">
          <span class="carousel-current-index" id="carousel-current-index">1</span>
          <span>/</span>
          <span>${imageList.length}</span>
        </div>

        <div class="carousel-viewport">
          <div class="carousel-track" id="carousel-track">
            ${imageList.map((imgObj, idx) => `
              <div class="carousel-slide" data-index="${idx}">
                ${isPortrait ? `
                  <div class="carousel-portrait-wrapper">
                    <div class="carousel-portrait-backdrop" style="background-image: url('${imgObj.src}');" aria-hidden="true"></div>
                    <img src="${imgObj.src}" alt="${imgObj.caption}" class="carousel-img-portrait" loading="lazy">
                  </div>
                ` : `
                  <img src="${imgObj.src}" alt="${imgObj.caption}" class="carousel-img-landscape" loading="lazy">
                `}
              </div>
            `).join('')}
          </div>

          ${imageList.length > 1 ? `
            <button type="button" class="carousel-control-btn carousel-btn-prev" id="carousel-prev" aria-label="Lihat foto sebelumnya">
              <i data-lucide="chevron-left"></i>
            </button>
            <button type="button" class="carousel-control-btn carousel-btn-next" id="carousel-next" aria-label="Lihat foto selanjutnya">
              <i data-lucide="chevron-right"></i>
            </button>
          ` : ''}
        </div>

        <div class="carousel-footer-bar">
          <div class="carousel-caption-text" id="carousel-caption">
            ${imageList[0].caption}
          </div>
          ${imageList.length > 1 ? `
            <div class="carousel-dots-group">
              ${imageList.map((_, idx) => `
                <button type="button" class="carousel-dot-btn ${idx === 0 ? 'active' : ''}" data-slide="${idx}" aria-label="Beralih ke foto ke-${idx + 1}"></button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;

    modalBodyContent.innerHTML = `
      ${carouselMarkup}
      <div class="modal-body-padding">
        <h3 class="modal-title">${data.title}</h3>
        <p class="modal-desc">${data.description}</p>
        
        <h4 class="modal-section-title">Fitur Utama</h4>
        <div class="modal-features-list">
          ${data.features.map(f => `
            <div class="modal-feature-item">
              <i data-lucide="check-circle-2"></i>
              <span>${f}</span>
            </div>
          `).join('')}
        </div>

        <h4 class="modal-section-title">Teknologi yang Digunakan</h4>
        <div class="project-tech-tags" style="margin-bottom: 20px;">
          ${data.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>

        <div style="background-color: var(--bg-subtle); padding: 14px 18px; border-radius: var(--radius-md); font-size: 0.88rem; color: var(--text-secondary); border-left: 3px solid var(--accent-blue);">
          <strong style="color: var(--text-primary); display: block; margin-bottom: 4px;">Informasi Proyek:</strong>
          ${data.statusNotice}
        </div>
      </div>
    `;

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Kunci scroll halaman belakang
    initLucide();

    // Inisialisasi logika carousel
    activeCarousel = initModalCarousel(imageList, isPortrait);
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeCarousel = null;
  };

  // Delegasi tombol buka modal
  document.querySelectorAll('.btn-detail-trigger, .btn-preview-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      if (projectId) {
        openProjectModal(projectId);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  // Dukungan Navigasi Keyboard (Escape untuk tutup, Panah Kiri/Kanan untuk ganti foto)
  document.addEventListener('keydown', (e) => {
    if (projectModal && projectModal.classList.contains('open')) {
      if (e.key === 'Escape') {
        closeProjectModal();
      } else if (e.key === 'ArrowLeft' && activeCarousel) {
        activeCarousel.prev();
      } else if (e.key === 'ArrowRight' && activeCarousel) {
        activeCarousel.next();
      }
    }
  });


  // =========================================================================
  // 8. VALIDASI FORMULIR KONTAK (BAHASA INDONESIA)
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const messageError = document.getElementById('message-error');
  const formAlert = document.getElementById('form-alert');

  // Pola regex email standar
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(String(email).toLowerCase());
  };

  const setFieldError = (inputElement, errorElement, message) => {
    inputElement.classList.add('input-error');
    errorElement.textContent = message;
  };

  const clearFieldError = (inputElement, errorElement) => {
    inputElement.classList.remove('input-error');
    errorElement.textContent = '';
  };

  // Event listener input real-time untuk membersihkan pesan kesalahan
  if (nameInput) nameInput.addEventListener('input', () => clearFieldError(nameInput, nameError));
  if (emailInput) emailInput.addEventListener('input', () => clearFieldError(emailInput, emailError));
  if (subjectInput) subjectInput.addEventListener('input', () => clearFieldError(subjectInput, subjectError));
  if (messageInput) messageInput.addEventListener('input', () => clearFieldError(messageInput, messageError));

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Reset alert status
      if (formAlert) {
        formAlert.style.display = 'none';
        formAlert.className = 'form-alert';
        formAlert.textContent = '';
      }

      // Validasi Nama Lengkap
      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (!nameVal) {
        setFieldError(nameInput, nameError, 'Nama lengkap wajib diisi.');
        isValid = false;
      } else if (nameVal.length < 3) {
        setFieldError(nameInput, nameError, 'Nama lengkap minimal berisi 3 karakter.');
        isValid = false;
      } else {
        clearFieldError(nameInput, nameError);
      }

      // Validasi Email
      const emailVal = emailInput ? emailInput.value.trim() : '';
      if (!emailVal) {
        setFieldError(emailInput, emailError, 'Alamat email wajib diisi.');
        isValid = false;
      } else if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, emailError, 'Format alamat email tidak valid (contoh: nama@domain.com).');
        isValid = false;
      } else {
        clearFieldError(emailInput, emailError);
      }

      // Validasi Subjek
      const subjectVal = subjectInput ? subjectInput.value.trim() : '';
      if (!subjectVal) {
        setFieldError(subjectInput, subjectError, 'Subjek pesan wajib diisi.');
        isValid = false;
      } else if (subjectVal.length < 4) {
        setFieldError(subjectInput, subjectError, 'Subjek pesan minimal berisi 4 karakter.');
        isValid = false;
      } else {
        clearFieldError(subjectInput, subjectError);
      }

      // Validasi Pesan
      const messageVal = messageInput ? messageInput.value.trim() : '';
      if (!messageVal) {
        setFieldError(messageInput, messageError, 'Isi pesan wajib diisi.');
        isValid = false;
      } else if (messageVal.length < 10) {
        setFieldError(messageInput, messageError, 'Isi pesan minimal berisi 10 karakter agar maksud tersampaikan.');
        isValid = false;
      } else {
        clearFieldError(messageInput, messageError);
      }

      // Jika formulir valid
      if (isValid) {
        // PERINGATAN KETENTUAN: Jangan mengklaim pesan berhasil terkirim ke backend jika belum terhubung
        if (formAlert) {
          formAlert.className = 'form-alert info';
          formAlert.innerHTML = `
            <strong>Terima kasih atas minat Anda, ${escapeHtml(nameVal)}!</strong><br>
            Seluruh kolom data telah tervalidasi dengan benar. Saat ini formulir berjalan dalam mode portofolio statis (belum tersambung ke layanan pengiriman email otomatis). Silakan hubungi saya secara langsung melalui WhatsApp atau kirim email ke <a href="mailto:anam.khoirul@gmail.com" style="text-decoration: underline; font-weight: 600;">anam.khoirul@gmail.com</a>.
          `;
          formAlert.style.display = 'block';
          formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // Reset nilai formulir setelah konfirmasi
        contactForm.reset();
      } else {
        if (formAlert) {
          formAlert.className = 'form-alert error';
          formAlert.textContent = 'Mohon periksa kembali kolom formulir yang belum terisi dengan benar.';
          formAlert.style.display = 'block';
        }
      }
    });
  }

  // Fungsi utilitas sanitasi teks untuk keamanan XSS
  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }


  // =========================================================================
  // 9. FEEDBACK UNDUH CV
  // =========================================================================
  const btnUnduhCV = document.getElementById('btn-unduh-cv');
  if (btnUnduhCV) {
    btnUnduhCV.addEventListener('click', () => {
      // Tombol mengunduh file PDF asli yang telah disediakan
      console.log('Mengunduh berkas Curriculum Vitae Khoirul Anam...');
    });
  }

});
