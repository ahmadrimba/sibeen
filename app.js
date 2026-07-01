// ================= STATE & DATA MANAGEMENT =================

// Default Services
const DEFAULT_SERVICES = [
  { id: 'srv-1', name: 'Fast Cleaning', desc: 'Pencucian kilat bagian luar (midsole & upper) dalam waktu 24 jam.', time: '1 Hari', price: 30000 },
  { id: 'srv-2', name: 'Deep Cleaning', desc: 'Pembersihan menyeluruh seluruh bagian sepatu luar, dalam, insole, outsole, dan tali sepatu.', time: '2–3 Hari', price: 50000 },
  { id: 'srv-3', name: 'Whitening', desc: 'Menghilangkan noda kuning (oxidized) pada midsole karet sepatu putih agar kembali cerah.', time: '2 Hari', price: 60000 },
  { id: 'srv-4', name: 'Repaint', desc: 'Pengecatan ulang warna asli sepatu yang sudah pudar menggunakan cat premium anti luntur.', time: '5 Hari', price: 120000 },
  { id: 'srv-5', name: 'Recolor', desc: 'Mengubah warna asli sepatu secara total ke warna baru sesuai selera Anda.', time: '5 Hari', price: 150000 },
  { id: 'srv-6', name: 'Waterproof', desc: 'Lapisan pelindung khusus untuk mencegah air dan noda menempel pada material sepatu.', time: '1 Hari', price: 25000 }
];

// Default Settings
const DEFAULT_SETTINGS = {
  shopName: 'Sibeen Shoes Clean & Treatment',
  phone: '+6281234567890',
  email: 'info@sibeen.com',
  address: 'Jl. Tekno Raya No. 42, Jakarta, Indonesia',
  qrisUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=Sibeen%20Shoes%20Care'
};

// Mock Testimonials
const MOCK_TESTIMONIALS = [
  { name: 'Rimba', role: 'Mahasiswa', text: 'Sangat puas dengan layanan Whitening-nya! Sepatu Nike AF1 saya yang tadinya kuning parah sekarang bersih seperti baru lagi. Tracking statusnya juga sangat membantu.', rating: 5 },
  { name: 'Dewi', role: 'Karyawan Swasta', text: 'Fast Cleaning-nya beneran cepat dan bersih! Booking pagi, sorenya status sudah Siap Diambil. Gak perlu ribet nanya via WA lagi.', rating: 5 },
  { name: 'Bambang', role: 'Sneakerhead', text: 'Mencoba layanan Repaint untuk sepatu Jordan 1 lama saya. Hasilnya presisi banget, warnanya pas dan catnya rapi. Sibeen emang tempat service sepatu terbaik.', rating: 5 }
];

// The 11 Steps in Order
const TRACKING_STEPS = [
  'Booking Dibuat',
  'Menunggu Konfirmasi',
  'Sepatu Diterima',
  'Antrian',
  'Cleaning',
  'Drying',
  'Treatment',
  'Quality Check',
  'Packing',
  'Siap Diambil',
  'Selesai'
];

// Mock Order Images (Base64 or URL)
const IMG_BEFORE_DEFAULT = 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=400';
const IMG_AFTER_DEFAULT = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=400';

// Default Orders
const DEFAULT_ORDERS = [
  {
    id: 'SB-892104',
    name: 'Rimba',
    phone: '081234567890',
    jenis: 'Sneakers',
    merk: 'Nike',
    warna: 'White / White',
    kondisi: 'Menguning (Unyellowing)',
    serviceId: 'srv-3',
    serviceName: 'Whitening',
    price: 60000,
    note: 'Insole tolong dibersihkan teliti, ada noda kecap dikit.',
    status: 'Cleaning',
    payment: 'Lunas',
    dateCreated: '2026-06-29T08:00:00.000Z',
    dateUpdated: '2026-06-30T10:15:00.000Z',
    estCompletion: '2 Hari',
    imgBefore: IMG_BEFORE_DEFAULT,
    imgAfter: null,
    proofUrl: null,
    timeline: [
      { step: 'Booking Dibuat', time: '2026-06-29T08:00:00.000Z' },
      { step: 'Menunggu Konfirmasi', time: '2026-06-29T09:15:00.000Z' },
      { step: 'Sepatu Diterima', time: '2026-06-29T13:30:00.000Z' },
      { step: 'Antrian', time: '2026-06-30T08:00:00.000Z' },
      { step: 'Cleaning', time: '2026-06-30T10:15:00.000Z' }
    ]
  },
  {
    id: 'SB-731295',
    name: 'Siti Aminah',
    phone: '089876543210',
    jenis: 'Canvas',
    merk: 'Vans',
    warna: 'Black / White',
    kondisi: 'Berdebu / Sedikit Kotor',
    serviceId: 'srv-1',
    serviceName: 'Fast Cleaning',
    price: 30000,
    note: 'Tali sepatu tolong dicuci juga.',
    status: 'Siap Diambil',
    payment: 'Lunas',
    dateCreated: '2026-07-01T07:12:00.000Z',
    dateUpdated: '2026-07-01T11:45:00.000Z',
    estCompletion: '1 Hari',
    imgBefore: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=400',
    imgAfter: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=400',
    proofUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BuktiSiti',
    timeline: [
      { step: 'Booking Dibuat', time: '2026-07-01T07:12:00.000Z' },
      { step: 'Menunggu Konfirmasi', time: '2026-07-01T07:30:00.000Z' },
      { step: 'Sepatu Diterima', time: '2026-07-01T08:15:00.000Z' },
      { step: 'Antrian', time: '2026-07-01T08:45:00.000Z' },
      { step: 'Cleaning', time: '2026-07-01T09:00:00.000Z' },
      { step: 'Drying', time: '2026-07-01T10:00:00.000Z' },
      { step: 'Quality Check', time: '2026-07-01T11:00:00.000Z' },
      { step: 'Packing', time: '2026-07-01T11:30:00.000Z' },
      { step: 'Siap Diambil', time: '2026-07-01T11:45:00.000Z' }
    ]
  },
  {
    id: 'SB-104928',
    name: 'Ahmad Budi',
    phone: '085678901234',
    jenis: 'Leather / Kulit',
    merk: 'Nike',
    warna: 'Red / Black',
    kondisi: 'Warna Pudar (Butuh Repaint)',
    serviceId: 'srv-4',
    serviceName: 'Repaint',
    price: 120000,
    note: 'Samakan cat merah dengan merah aslinya ya mas.',
    status: 'Antrian',
    payment: 'Menunggu Verifikasi',
    dateCreated: '2026-06-30T09:40:00.000Z',
    dateUpdated: '2026-06-30T16:00:00.000Z',
    estCompletion: '5 Hari',
    imgBefore: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400',
    imgAfter: null,
    proofUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BuktiAhmad',
    timeline: [
      { step: 'Booking Dibuat', time: '2026-06-30T09:40:00.000Z' },
      { step: 'Menunggu Konfirmasi', time: '2026-06-30T11:00:00.000Z' },
      { step: 'Sepatu Diterima', time: '2026-06-30T14:15:00.000Z' },
      { step: 'Antrian', time: '2026-06-30T16:00:00.000Z' }
    ]
  },
  {
    id: 'SB-482019',
    name: 'Dewi Lestari',
    phone: '081345678901',
    jenis: 'Running / Sport',
    merk: 'Adidas',
    warna: 'Grey',
    kondisi: 'Sangat Kotor / Lumpur',
    serviceId: 'srv-2',
    serviceName: 'Deep Cleaning',
    price: 50000,
    note: 'Bekas lumpur kehujanan, tolong bagian jaring-jaringnya.',
    status: 'Selesai',
    payment: 'Lunas',
    dateCreated: '2026-06-27T08:30:00.000Z',
    dateUpdated: '2026-06-29T17:00:00.000Z',
    estCompletion: '2 Hari',
    imgBefore: IMG_BEFORE_DEFAULT,
    imgAfter: IMG_AFTER_DEFAULT,
    proofUrl: null,
    timeline: [
      { step: 'Booking Dibuat', time: '2026-06-27T08:30:00.000Z' },
      { step: 'Menunggu Konfirmasi', time: '2026-06-27T09:15:00.000Z' },
      { step: 'Sepatu Diterima', time: '2026-06-27T11:00:00.000Z' },
      { step: 'Antrian', time: '2026-06-27T12:00:00.000Z' },
      { step: 'Cleaning', time: '2026-06-28T09:00:00.000Z' },
      { step: 'Drying', time: '2026-06-28T14:00:00.000Z' },
      { step: 'Quality Check', time: '2026-06-29T10:00:00.000Z' },
      { step: 'Packing', time: '2026-06-29T13:00:00.000Z' },
      { step: 'Siap Diambil', time: '2026-06-29T14:30:00.000Z' },
      { step: 'Selesai', time: '2026-06-29T17:00:00.000Z' }
    ]
  }
];

// App State Cache
let services = JSON.parse(localStorage.getItem('sibeen_services')) || DEFAULT_SERVICES;
let settings = JSON.parse(localStorage.getItem('sibeen_settings')) || DEFAULT_SETTINGS;
let orders = JSON.parse(localStorage.getItem('sibeen_orders')) || DEFAULT_ORDERS;

// Write initial data to localstorage if empty
if (!localStorage.getItem('sibeen_services')) localStorage.setItem('sibeen_services', JSON.stringify(services));
if (!localStorage.getItem('sibeen_settings')) localStorage.setItem('sibeen_settings', JSON.stringify(settings));
if (!localStorage.getItem('sibeen_orders')) localStorage.setItem('sibeen_orders', JSON.stringify(orders));

// ================= DATE HELPERS =================
function formatDate(isoString) {
  if (!isoString) return '-';
  const date = new Date(isoString);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }) + ' ' + date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getLocalDateString(isoString) {
  if (!isoString) return '-';
  const date = new Date(isoString);
  return date.toISOString().split('T')[0];
}

// ================= ROUTING & VIEW SWITCHING =================
function navigateTo(sectionId) {
  // Hide customer/admin wrapper accordingly
  const customerPortal = document.getElementById('customer-portal');
  const adminPortal = document.getElementById('admin-portal');

  if (sectionId === 'admin' || sectionId.startsWith('admin-') || ['dashboard', 'pesanan', 'pelanggan', 'layanan', 'pembayaran', 'laporan', 'pengaturan'].includes(sectionId)) {
    customerPortal.style.display = 'none';
    adminPortal.style.display = 'block';
    
    // Default view inside admin is dashboard
    if (sectionId === 'admin') {
      switchAdminView('dashboard');
    }
  } else {
    adminPortal.style.display = 'none';
    customerPortal.style.display = 'block';

    // Remove active classes on nav
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    // Hide all sections
    document.querySelectorAll('#customer-portal section').forEach(sec => sec.classList.remove('active-section'));

    // Set active section
    const activeSec = document.getElementById(`${sectionId}-section`);
    if (activeSec) {
      activeSec.classList.add('active-section');
    }

    // Set active nav link
    const activeLink = document.getElementById(`nav-${sectionId}`);
    if (activeLink) {
      activeLink.classList.add('active');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Close mobile nav menu
  document.getElementById('nav-links').classList.remove('mobile-active');
}

function switchAdminView(viewId) {
  // Hide all subviews
  document.querySelectorAll('.admin-subview').forEach(view => {
    view.style.display = 'none';
  });

  // Show target view
  const targetView = document.getElementById(`view-${viewId}`);
  if (targetView) {
    targetView.style.display = 'block';
  }

  // Update active sidebar link
  document.querySelectorAll('.admin-menu-link').forEach(link => {
    link.classList.remove('active');
  });

  const activeMenu = document.querySelector(`.admin-menu-link[onclick="switchAdminView('${viewId}')"]`);
  if (activeMenu) {
    activeMenu.classList.add('active');
  }

  // Update title & subtitle
  const titleEl = document.getElementById('admin-view-title');
  const subtitleEl = document.getElementById('admin-view-subtitle');

  switch (viewId) {
    case 'dashboard':
      titleEl.innerText = 'Dashboard';
      subtitleEl.innerText = 'Ringkasan operasional laundry sepatu hari ini.';
      renderAdminDashboard();
      break;
    case 'pesanan':
      titleEl.innerText = 'Kelola Pesanan';
      subtitleEl.innerText = 'Pantau progress pengerjaan sepatu & status pembayaran.';
      renderAdminOrdersTable();
      break;
    case 'pelanggan':
      titleEl.innerText = 'Daftar Pelanggan';
      subtitleEl.innerText = 'Riwayat data kontak dan frekuensi order pelanggan.';
      renderAdminCustomersTable();
      break;
    case 'layanan':
      titleEl.innerText = 'Kelola Layanan';
      subtitleEl.innerText = 'Tambah, ubah, atau hapus menu treatment sepatu.';
      renderAdminServicesTable();
      break;
    case 'pembayaran':
      titleEl.innerText = 'Verifikasi Pembayaran';
      subtitleEl.innerText = 'Proses validasi bukti transfer/QRIS dari pelanggan.';
      renderAdminPaymentsTable();
      break;
    case 'laporan':
      titleEl.innerText = 'Laporan Keuangan & Transaksi';
      subtitleEl.innerText = 'Filter, cetak, atau export laporan pendapatan laundry.';
      initLaporanView();
      break;
    case 'pengaturan':
      titleEl.innerText = 'Pengaturan Toko';
      subtitleEl.innerText = 'Sesuaikan nama outlet, nomor WA, alamat & scan QRIS.';
      initSettingsView();
      break;
  }
}

// Scroll to FAQ Helper
function scrollToFaq() {
  navigateTo('home');
  setTimeout(() => {
    const faqTarget = document.getElementById('faq-section-target');
    if (faqTarget) {
      faqTarget.scrollIntoView({ behavior: 'smooth' });
    }
  }, 100);
}

// ================= CUSTOMER PORTAL DYNAMIC RENDERING =================

// Render services list on home & services section
function renderCustomerServices() {
  const homeServicesContainer = document.getElementById('home-services-list');
  const fullServicesContainer = document.getElementById('full-services-list');
  const selectLayanan = document.getElementById('booking-layanan');

  if (!homeServicesContainer || !fullServicesContainer) return;

  // Clear previous
  homeServicesContainer.innerHTML = '';
  fullServicesContainer.innerHTML = '';
  selectLayanan.innerHTML = '<option value="" disabled selected>-- Pilih Layanan --</option>';

  services.forEach((srv, index) => {
    const cardHtml = `
      <div class="service-card animate-scale">
        <div class="service-icon">
          <i class="${getServiceIcon(srv.name)}"></i>
        </div>
        <h3>${srv.name}</h3>
        <p>${srv.desc}</p>
        <div class="service-meta">
          <span class="service-price">Rp ${srv.price.toLocaleString('id-ID')}</span>
          <span class="service-time"><i class="fa-regular fa-clock"></i> ${srv.time}</span>
        </div>
      </div>
    `;

    // Only load first 3 in home services
    if (index < 3) {
      homeServicesContainer.insertAdjacentHTML('beforeend', cardHtml);
    }
    
    // Load all in services page
    fullServicesContainer.insertAdjacentHTML('beforeend', cardHtml);

    // Populate Booking dropdown
    const option = document.createElement('option');
    option.value = srv.id;
    option.innerText = `${srv.name} - Rp ${srv.price.toLocaleString('id-ID')} (${srv.time})`;
    selectLayanan.appendChild(option);
  });
}

function getServiceIcon(name) {
  name = name.toLowerCase();
  if (name.includes('fast')) return 'fa-solid fa-bolt';
  if (name.includes('deep')) return 'fa-solid fa-soap';
  if (name.includes('white') || name.includes('unyellowing')) return 'fa-solid fa-wand-magic-sparkles';
  if (name.includes('paint') || name.includes('recolor')) return 'fa-solid fa-paint-brush';
  if (name.includes('waterproof')) return 'fa-solid fa-umbrella';
  return 'fa-solid fa-shoe-prints';
}

function renderCustomerTestimonials() {
  const container = document.getElementById('testimonials-list');
  if (!container) return;
  container.innerHTML = '';

  MOCK_TESTIMONIALS.forEach(testi => {
    let ratingStars = '';
    for (let i = 0; i < testi.rating; i++) {
      ratingStars += '<i class="fa-solid fa-star"></i>';
    }

    container.insertAdjacentHTML('beforeend', `
      <div class="testi-card animate-scale">
        <div class="testi-rating">${ratingStars}</div>
        <p class="testi-text">"${testi.text}"</p>
        <div class="testi-profile">
          <div class="testi-avatar">${testi.name.charAt(0)}</div>
          <div class="testi-info">
            <h4>${testi.name}</h4>
            <p>${testi.role}</p>
          </div>
        </div>
      </div>
    `);
  });
}

// Update settings display in footer
function updateBrandInfo() {
  document.getElementById('footer-setting-phone').innerText = settings.phone;
  document.getElementById('footer-setting-email').innerText = settings.email;
  // Update admin profile details
  document.getElementById('set-shop-name').value = settings.shopName;
  document.getElementById('set-phone').value = settings.phone;
  document.getElementById('set-email').value = settings.email;
  document.getElementById('set-address').value = settings.address;
  document.getElementById('settings-qris-preview').src = settings.qrisUrl;
  document.getElementById('pay-qris-image').src = settings.qrisUrl;
}

// ================= CUSTOMER BOOKING LOGIC =================
let uploadedShoePhotoBase64 = null;

// Photo upload listeners
document.getElementById('booking-foto').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    uploadedShoePhotoBase64 = event.target.result;
    const preview = document.getElementById('booking-photo-preview');
    preview.querySelector('img').src = uploadedShoePhotoBase64;
    preview.style.display = 'flex';
  };
  reader.readAsDataURL(file);
});

// Reset Booking form
function resetBookingForm() {
  document.getElementById('booking-form').reset();
  uploadedShoePhotoBase64 = null;
  document.getElementById('booking-photo-preview').style.display = 'none';
  document.getElementById('booking-form-wrap').style.display = 'block';
  document.getElementById('booking-success-wrap').style.display = 'none';
}

// Handle Form Submit
document.getElementById('booking-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const nama = document.getElementById('booking-nama').value.trim();
  const phone = document.getElementById('booking-phone').value.trim();
  const jenis = document.getElementById('booking-jenis').value;
  const merk = document.getElementById('booking-merk').value.trim();
  const warna = document.getElementById('booking-warna').value.trim() || '-';
  const kondisi = document.getElementById('booking-kondisi').value;
  const serviceId = document.getElementById('booking-layanan').value;
  const catatan = document.getElementById('booking-catatan').value.trim() || '-';

  // Validation
  let isValid = true;

  // Validate Name
  if (!nama) {
    showError('booking-nama');
    isValid = false;
  } else {
    hideError('booking-nama');
  }

  // Validate Phone
  if (!phone || phone.length < 10) {
    showError('booking-phone');
    isValid = false;
  } else {
    hideError('booking-phone');
  }

  // Validate Jenis
  if (!jenis) {
    showError('booking-jenis');
    isValid = false;
  } else {
    hideError('booking-jenis');
  }

  // Validate Merk
  if (!merk) {
    showError('booking-merk');
    isValid = false;
  } else {
    hideError('booking-merk');
  }

  // Validate Layanan
  if (!serviceId) {
    showError('booking-layanan');
    isValid = false;
  } else {
    hideError('booking-layanan');
  }

  if (!isValid) return;

  // Generate Booking Code: SB-XXXXXX (6 random digits)
  const orderCode = 'SB-' + Math.floor(100000 + Math.random() * 900000);

  // Retrieve chosen service details
  const chosenService = services.find(s => s.id === serviceId);

  // Create new order object
  const newOrder = {
    id: orderCode,
    name: nama,
    phone: phone,
    jenis: jenis,
    merk: merk,
    warna: warna,
    kondisi: kondisi,
    serviceId: serviceId,
    serviceName: chosenService.name,
    price: chosenService.price,
    note: catatan,
    status: 'Booking Dibuat',
    payment: 'Belum Bayar',
    dateCreated: new Date().toISOString(),
    dateUpdated: new Date().toISOString(),
    estCompletion: chosenService.time,
    imgBefore: uploadedShoePhotoBase64 || IMG_BEFORE_DEFAULT,
    imgAfter: null,
    proofUrl: null,
    timeline: [
      { step: 'Booking Dibuat', time: new Date().toISOString() }
    ]
  };

  // Push to localstorage array
  orders.push(newOrder);
  localStorage.setItem('sibeen_orders', JSON.stringify(orders));

  // Display Success Page
  document.getElementById('created-booking-code').innerText = orderCode;
  document.getElementById('booking-form-wrap').style.display = 'none';
  document.getElementById('booking-success-wrap').style.display = 'block';
  
  // Trigger dynamic rendering updates
  renderAdminDashboard();
  
  // Show standard notification badge inside Admin Panel
  document.getElementById('notif-badge').style.display = 'block';

  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function showError(inputId) {
  const group = document.getElementById(inputId).parentElement;
  const err = group.querySelector('.error-msg');
  if (err) err.style.display = 'block';
}

function hideError(inputId) {
  const group = document.getElementById(inputId).parentElement;
  const err = group.querySelector('.error-msg');
  if (err) err.style.display = 'none';
}

function copyBookingCode() {
  const code = document.getElementById('created-booking-code').innerText;
  navigator.clipboard.writeText(code).then(() => {
    alert('Kode pesanan berhasil disalin: ' + code);
  });
}

function trackFromSuccess() {
  const code = document.getElementById('created-booking-code').innerText;
  document.getElementById('track-code-input').value = code;
  navigateTo('tracking');
  searchTrackingOrder();
}

// ================= CUSTOMER TRACKING LOGIC =================
function searchTrackingOrder() {
  const inputCode = document.getElementById('track-code-input').value.trim().toUpperCase();
  const errorEl = document.getElementById('tracking-error');
  const resultWrap = document.getElementById('tracking-result-wrap');

  if (!inputCode) {
    errorEl.innerText = 'Kode pesanan wajib diisi!';
    errorEl.style.display = 'block';
    resultWrap.style.display = 'none';
    return;
  }

  // Find Order
  const order = orders.find(o => o.id === inputCode);

  if (!order) {
    errorEl.innerText = 'Kode pesanan tidak ditemukan. Periksa kembali penulisan kode Anda.';
    errorEl.style.display = 'block';
    resultWrap.style.display = 'none';
    return;
  }

  // Clear Error
  errorEl.style.display = 'none';

  // Render tracking data
  document.getElementById('track-order-code').innerText = order.id;
  document.getElementById('track-cust-name').innerText = order.name;
  document.getElementById('track-cust-phone').innerText = order.phone;
  document.getElementById('track-shoe-detail').innerText = `${order.merk} (${order.warna}) - ${order.jenis}`;
  document.getElementById('track-service-name').innerText = order.serviceName;
  document.getElementById('track-est-completion').innerText = order.estCompletion;
  document.getElementById('track-total-price').innerText = 'Rp ' + order.price.toLocaleString('id-ID');

  // Set Payment Status badge
  const payBadge = document.getElementById('track-payment-status');
  payBadge.innerText = order.payment;
  payBadge.className = 'badge'; // Reset classes
  if (order.payment === 'Lunas') {
    payBadge.classList.add('badge-success');
    document.getElementById('track-pay-btn').style.display = 'none';
  } else if (order.payment === 'Menunggu Verifikasi') {
    payBadge.classList.add('badge-warning');
    document.getElementById('track-pay-btn').style.display = 'none';
  } else {
    payBadge.classList.add('badge-danger');
    document.getElementById('track-pay-btn').style.display = 'block';
  }

  // Bank WhatsApp Link URL Generator
  const waMessage = encodeURIComponent(`Halo Admin Sibeen, saya ingin bertanya tentang pesanan saya dengan kode ${order.id}.`);
  document.getElementById('track-wa-btn').href = `https://wa.me/${settings.phone.replace(/[^0-9]/g, '')}?text=${waMessage}`;

  // Image Before & After
  document.getElementById('track-img-before').src = order.imgBefore || IMG_BEFORE_DEFAULT;
  const imgAfterEl = document.getElementById('track-img-after');
  if (order.imgAfter) {
    imgAfterEl.src = order.imgAfter;
    imgAfterEl.style.opacity = '1';
  } else {
    imgAfterEl.src = IMG_AFTER_DEFAULT;
    imgAfterEl.style.opacity = '0.4';
  }

  // Draw Timeline
  const timelineBox = document.getElementById('tracking-timeline-box');
  timelineBox.innerHTML = '';

  // Get index of current status
  const currentStatusIndex = TRACKING_STEPS.indexOf(order.status);

  TRACKING_STEPS.forEach((step, index) => {
    let stepClass = '';
    let timestamp = '';

    // Check if step is completed, active, or pending
    const timeMatch = order.timeline.find(t => t.step === step);

    if (timeMatch) {
      timestamp = formatDate(timeMatch.time);
      if (step === order.status) {
        stepClass = 'active';
      } else {
        stepClass = 'completed';
      }
    } else {
      if (index <= currentStatusIndex) {
        // Fallback for missing timeline step dates
        stepClass = 'completed';
        timestamp = formatDate(order.dateUpdated);
      } else {
        stepClass = 'pending';
      }
    }

    timelineBox.insertAdjacentHTML('beforeend', `
      <div class="timeline-item ${stepClass}">
        <div class="timeline-marker"></div>
        <div class="timeline-content">
          <div class="timeline-title">${step}</div>
          <div class="timeline-time">${timestamp}</div>
        </div>
      </div>
    `);
  });

  // Display results view
  resultWrap.style.display = 'block';
}

// Payment modal trigger
let selectedPaymentMethodVal = 'qris';

function openPaymentModal() {
  const code = document.getElementById('track-order-code').innerText;
  const order = orders.find(o => o.id === code);
  
  if (!order) return;

  document.getElementById('pay-order-code-hidden').value = order.id;
  document.getElementById('pay-modal-total-text').innerText = 'Rp ' + order.price.toLocaleString('id-ID');
  
  // Reset payment proof preview
  document.getElementById('pay-proof-preview').style.display = 'none';
  document.getElementById('payment-proof-form').reset();

  document.getElementById('customer-payment-modal').classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

function selectPaymentMethod(method) {
  selectedPaymentMethodVal = method;
  const qrisBox = document.getElementById('method-qris-wrap');
  const bankBox = document.getElementById('method-bank-wrap');
  const qrisView = document.getElementById('payment-view-qris');
  const bankView = document.getElementById('payment-view-bank');

  if (method === 'qris') {
    qrisBox.classList.add('selected');
    bankBox.classList.remove('selected');
    qrisView.style.display = 'block';
    bankView.style.display = 'none';
  } else {
    bankBox.classList.add('selected');
    qrisBox.classList.remove('selected');
    bankView.style.display = 'block';
    qrisView.style.display = 'none';
  }
}

// Capture client payment proof upload
let proofImageBase64 = null;
document.getElementById('pay-proof-file').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    proofImageBase64 = event.target.result;
    const preview = document.getElementById('pay-proof-preview');
    preview.querySelector('img').src = proofImageBase64;
    preview.style.display = 'flex';
  };
  reader.readAsDataURL(file);
});

// Handle Payment proof submission
document.getElementById('payment-proof-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const code = document.getElementById('pay-order-code-hidden').value;
  const orderIndex = orders.findIndex(o => o.id === code);

  if (orderIndex === -1) return;

  orders[orderIndex].payment = 'Menunggu Verifikasi';
  orders[orderIndex].proofUrl = proofImageBase64 || 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BuktiUploadManual';
  orders[orderIndex].dateUpdated = new Date().toISOString();

  // Save changes
  localStorage.setItem('sibeen_orders', JSON.stringify(orders));

  // Reload tracking details view
  searchTrackingOrder();

  // Close modal
  closeModal('customer-payment-modal');

  // Trigger admin panels updates
  renderAdminDashboard();

  alert('Bukti pembayaran berhasil diupload! Admin akan segera melakukan verifikasi pembayaran Anda.');
});

// ================= ADMIN PORTAL LOGIN / AUTH LOGIC =================
document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const errorEl = document.getElementById('login-error');

  // Admin login details
  if (email === 'admin@sibeen.com' && password === 'password123') {
    errorEl.style.display = 'none';
    
    // Store simple auth flag in session
    sessionStorage.setItem('sibeen_admin_authenticated', 'true');
    
    // Switch to admin portal view
    navigateTo('admin');
  } else {
    errorEl.style.display = 'block';
  }
});

function logoutAdmin() {
  sessionStorage.removeItem('sibeen_admin_authenticated');
  navigateTo('home');
}

function checkNotification() {
  document.getElementById('notif-badge').style.display = 'none';
  switchAdminView('pesanan');
}

// ================= ADMIN: 1. DASHBOARD ANALYTICS =================
function renderAdminDashboard() {
  // Count Stats
  const totalOrders = orders.length;
  
  const activeCleaning = orders.filter(o => 
    !['Selesai', 'Booking Dibuat', 'Menunggu Konfirmasi', 'Siap Diambil'].includes(o.status)
  ).length;

  const today = new Date().toISOString().split('T')[0];
  const totalRevenueToday = orders
    .filter(o => o.payment === 'Lunas' && o.dateUpdated.startsWith(today))
    .reduce((sum, o) => sum + o.price, 0);

  const pendingPaymentsCount = orders.filter(o => o.payment === 'Menunggu Verifikasi').length;

  // Render text
  document.getElementById('stat-total-orders').innerText = totalOrders;
  document.getElementById('stat-cleaning-orders').innerText = activeCleaning;
  document.getElementById('stat-revenue-today').innerText = 'Rp ' + totalRevenueToday.toLocaleString('id-ID');
  document.getElementById('stat-pending-payments').innerText = pendingPaymentsCount;

  // Render Recent Orders (Limit 5)
  const recentTable = document.getElementById('dashboard-recent-orders');
  recentTable.innerHTML = '';

  const sortedOrders = [...orders].sort((a, b) => new Date(b.dateUpdated) - new Date(a.dateUpdated)).slice(0, 5);

  sortedOrders.forEach(o => {
    let statusClass = 'badge-info';
    if (o.status === 'Selesai') statusClass = 'badge-success';
    if (o.status === 'Booking Dibuat') statusClass = 'badge-danger';
    if (o.status === 'Siap Diambil') statusClass = 'badge-warning';

    let payClass = 'badge-danger';
    if (o.payment === 'Lunas') payClass = 'badge-success';
    if (o.payment === 'Menunggu Verifikasi') payClass = 'badge-warning';

    recentTable.insertAdjacentHTML('beforeend', `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.name}</td>
        <td>${o.merk} (${o.warna})</td>
        <td>${o.serviceName}</td>
        <td><span class="badge ${statusClass}">${o.status}</span></td>
        <td><span class="badge ${payClass}">${o.payment}</span></td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="openOrderDetailModal('${o.id}')">Detail</button>
        </td>
      </tr>
    `);
  });

  // Render Charts
  renderDashboardCharts();
}

function renderDashboardCharts() {
  // Weekly revenue calculations
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const today = new Date();
  const weeklyData = [];

  // Compute total for last 7 days
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dayName = days[d.getDay()];
    const dateStr = d.toISOString().split('T')[0];

    const dayRevenue = orders
      .filter(o => o.payment === 'Lunas' && o.dateUpdated.startsWith(dateStr))
      .reduce((sum, o) => sum + o.price, 0);

    weeklyData.push({ day: dayName, revenue: dayRevenue });
  }

  // Draw SVG Bar Chart
  const chartWrap = document.getElementById('bar-chart-wrap');
  chartWrap.innerHTML = '';
  
  const maxRevenue = Math.max(...weeklyData.map(d => d.revenue)) || 100000;

  weeklyData.forEach(data => {
    const heightPercent = maxRevenue > 0 ? (data.revenue / maxRevenue) * 100 : 0;
    const barHeight = Math.max(heightPercent * 1.5, 4); // Min 4px height

    chartWrap.insertAdjacentHTML('beforeend', `
      <div class="bar-item">
        <div class="bar-wrapper">
          <div class="bar-fill" style="height: ${barHeight}px;">
            <div class="bar-tooltip">Rp ${data.revenue.toLocaleString('id-ID')}</div>
          </div>
        </div>
        <div class="bar-label">${data.day}</div>
      </div>
    `);
  });

  // Renders popular services list (pie-chart representation)
  const serviceCounts = {};
  orders.forEach(o => {
    serviceCounts[o.serviceName] = (serviceCounts[o.serviceName] || 0) + 1;
  });

  const totalServicesOrders = Object.values(serviceCounts).reduce((sum, c) => sum + c, 0) || 1;

  const popularList = document.getElementById('popular-services-wrap');
  popularList.innerHTML = '';

  const colors = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  Object.entries(serviceCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .forEach(([name, count], index) => {
      const color = colors[index % colors.length];
      const percentage = Math.round((count / totalServicesOrders) * 100);

      popularList.insertAdjacentHTML('beforeend', `
        <div class="popular-service-item">
          <div class="popular-service-info">
            <div class="popular-service-color" style="background-color: ${color};"></div>
            <span class="popular-service-name">${name}</span>
          </div>
          <div class="popular-service-bar-wrap">
            <div class="popular-service-bar" style="width: ${percentage}%; background-color: ${color};"></div>
          </div>
          <div class="popular-service-count">${count}</div>
        </div>
      `);
    });
}

// ================= ADMIN: 2. KELOLA PESANAN =================
function renderAdminOrdersTable() {
  const tbody = document.getElementById('admin-orders-table-body');
  tbody.innerHTML = '';

  orders.forEach(o => {
    let statusClass = 'badge-info';
    if (o.status === 'Selesai') statusClass = 'badge-success';
    if (o.status === 'Booking Dibuat') statusClass = 'badge-danger';
    if (o.status === 'Siap Diambil') statusClass = 'badge-warning';

    let payClass = 'badge-danger';
    if (o.payment === 'Lunas') payClass = 'badge-success';
    if (o.payment === 'Menunggu Verifikasi') payClass = 'badge-warning';

    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.name} <br><small style="color: var(--text-muted);">${o.phone}</small></td>
        <td>${o.merk} (${o.warna}) <br><small style="color: var(--text-muted);">${o.jenis}</small></td>
        <td>${o.serviceName}</td>
        <td><span class="badge ${statusClass}">${o.status}</span></td>
        <td><span class="badge ${payClass}">${o.payment}</span></td>
        <td><strong>Rp ${o.price.toLocaleString('id-ID')}</strong></td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="openOrderDetailModal('${o.id}')">Update</button>
        </td>
      </tr>
    `);
  });
}

function filterOrdersTable() {
  const searchInput = document.getElementById('order-search-input').value.toLowerCase();
  const statusFilter = document.getElementById('order-status-filter').value;
  const tbody = document.getElementById('admin-orders-table-body');
  tbody.innerHTML = '';

  orders.forEach(o => {
    const matchesSearch = 
      o.id.toLowerCase().includes(searchInput) ||
      o.name.toLowerCase().includes(searchInput) ||
      o.merk.toLowerCase().includes(searchInput) ||
      o.serviceName.toLowerCase().includes(searchInput);

    const matchesStatus = !statusFilter || o.status === statusFilter;

    if (matchesSearch && matchesStatus) {
      let statusClass = 'badge-info';
      if (o.status === 'Selesai') statusClass = 'badge-success';
      if (o.status === 'Booking Dibuat') statusClass = 'badge-danger';
      if (o.status === 'Siap Diambil') statusClass = 'badge-warning';

      let payClass = 'badge-danger';
      if (o.payment === 'Lunas') payClass = 'badge-success';
      if (o.payment === 'Menunggu Verifikasi') payClass = 'badge-warning';

      tbody.insertAdjacentHTML('beforeend', `
        <tr>
          <td><strong>${o.id}</strong></td>
          <td>${o.name} <br><small style="color: var(--text-muted);">${o.phone}</small></td>
          <td>${o.merk} (${o.warna}) <br><small style="color: var(--text-muted);">${o.jenis}</small></td>
          <td>${o.serviceName}</td>
          <td><span class="badge ${statusClass}">${o.status}</span></td>
          <td><span class="badge ${payClass}">${o.payment}</span></td>
          <td><strong>Rp ${o.price.toLocaleString('id-ID')}</strong></td>
          <td>
            <button class="btn btn-primary btn-sm" onclick="openOrderDetailModal('${o.id}')">Update</button>
          </td>
        </tr>
      `);
    }
  });
}

// Modal Detail/Update Order
let uploadedAfterPhotoBase64 = null;

function openOrderDetailModal(orderId) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  document.getElementById('od-id').value = order.id;
  document.getElementById('od-code').innerText = order.id;
  document.getElementById('od-name').innerText = order.name;
  document.getElementById('od-phone').innerText = order.phone;
  document.getElementById('od-shoe').innerText = `${order.merk} (${order.warna}) - ${order.jenis}`;
  document.getElementById('od-service').innerText = order.serviceName;
  document.getElementById('od-note').innerText = order.note;

  document.getElementById('od-status-select').value = order.status;
  document.getElementById('od-payment-select').value = order.payment;
  document.getElementById('od-est-select').value = order.estCompletion;
  document.getElementById('od-price-input').value = order.price;

  // Images Previews
  document.getElementById('od-img-before-preview').src = order.imgBefore || IMG_BEFORE_DEFAULT;
  
  uploadedAfterPhotoBase64 = order.imgAfter;
  const afterPreview = document.getElementById('od-img-after-preview');
  if (order.imgAfter) {
    afterPreview.src = order.imgAfter;
    afterPreview.style.opacity = '1';
  } else {
    afterPreview.src = IMG_AFTER_DEFAULT;
    afterPreview.style.opacity = '0.5';
  }

  document.getElementById('order-detail-modal').classList.add('active');
}

// Upload dynamic after picture listener
document.getElementById('od-img-after-file').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    uploadedAfterPhotoBase64 = event.target.result;
    const preview = document.getElementById('od-img-after-preview');
    preview.src = uploadedAfterPhotoBase64;
    preview.style.opacity = '1';
  };
  reader.readAsDataURL(file);
});

// Update Order save submit
document.getElementById('order-update-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const id = document.getElementById('od-id').value;
  const orderIndex = orders.findIndex(o => o.id === id);

  if (orderIndex === -1) return;

  const newStatus = document.getElementById('od-status-select').value;
  const newPayment = document.getElementById('od-payment-select').value;
  const newEst = document.getElementById('od-est-select').value;
  const newPrice = parseInt(document.getElementById('od-price-input').value);

  // If status is updated, push to order timeline list
  const currentOrder = orders[orderIndex];
  
  if (currentOrder.status !== newStatus) {
    // If status is not in timeline yet, push it
    const alreadyExists = currentOrder.timeline.some(t => t.step === newStatus);
    if (!alreadyExists) {
      currentOrder.timeline.push({
        step: newStatus,
        time: new Date().toISOString()
      });
    }
  }

  currentOrder.status = newStatus;
  currentOrder.payment = newPayment;
  currentOrder.estCompletion = newEst;
  currentOrder.price = newPrice;
  currentOrder.imgAfter = uploadedAfterPhotoBase64;
  currentOrder.dateUpdated = new Date().toISOString();

  // Save changes
  localStorage.setItem('sibeen_orders', JSON.stringify(orders));

  // Reload tables
  renderAdminOrdersTable();
  renderAdminDashboard();

  closeModal('order-detail-modal');
  alert('Order ' + id + ' berhasil diperbarui!');
});

// ================= ADMIN: 3. KELOLA PELANGGAN =================
function renderAdminCustomersTable() {
  const tbody = document.getElementById('admin-customers-table-body');
  tbody.innerHTML = '';

  // Consolidate customers by unique name + phone
  const customerMap = {};

  orders.forEach(o => {
    const key = `${o.name.toLowerCase()}_${o.phone}`;
    if (!customerMap[key]) {
      customerMap[key] = {
        name: o.name,
        phone: o.phone,
        ordersCount: 0,
        totalSpent: 0
      };
    }
    customerMap[key].ordersCount += 1;
    customerMap[key].totalSpent += o.price;
  });

  let index = 1;
  Object.values(customerMap).forEach(cust => {
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td>${index++}</td>
        <td><strong>${cust.name}</strong></td>
        <td>${cust.phone}</td>
        <td>${cust.ordersCount} Pesanan</td>
        <td><strong>Rp ${cust.totalSpent.toLocaleString('id-ID')}</strong></td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="openWhatsAppChat('${cust.phone}')"><i class="fa-brands fa-whatsapp" style="color: #22c55e;"></i> WhatsApp</button>
        </td>
      </tr>
    `);
  });
}

function filterCustomersTable() {
  const searchInput = document.getElementById('cust-search-input').value.toLowerCase();
  const tbody = document.getElementById('admin-customers-table-body');
  tbody.innerHTML = '';

  // Consolidate customers
  const customerMap = {};

  orders.forEach(o => {
    const key = `${o.name.toLowerCase()}_${o.phone}`;
    if (!customerMap[key]) {
      customerMap[key] = {
        name: o.name,
        phone: o.phone,
        ordersCount: 0,
        totalSpent: 0
      };
    }
    customerMap[key].ordersCount += 1;
    customerMap[key].totalSpent += o.price;
  });

  let index = 1;
  Object.values(customerMap).forEach(cust => {
    const matches = cust.name.toLowerCase().includes(searchInput) || cust.phone.includes(searchInput);

    if (matches) {
      tbody.insertAdjacentHTML('beforeend', `
        <tr>
          <td>${index++}</td>
          <td><strong>${cust.name}</strong></td>
          <td>${cust.phone}</td>
          <td>${cust.ordersCount} Pesanan</td>
          <td><strong>Rp ${cust.totalSpent.toLocaleString('id-ID')}</strong></td>
          <td>
            <button class="btn btn-secondary btn-sm" onclick="openWhatsAppChat('${cust.phone}')"><i class="fa-brands fa-whatsapp" style="color: #22c55e;"></i> WhatsApp</button>
          </td>
        </tr>
      `);
    }
  });
}

function openWhatsAppChat(phone) {
  const formatted = phone.replace(/[^0-9]/g, '');
  window.open(`https://wa.me/${formatted}`, '_blank');
}

// ================= ADMIN: 4. KELOLA LAYANAN =================
function renderAdminServicesTable() {
  const tbody = document.getElementById('admin-services-table-body');
  tbody.innerHTML = '';

  services.forEach((srv, index) => {
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td>${index + 1}</td>
        <td><strong>${srv.name}</strong></td>
        <td>${srv.desc}</td>
        <td>${srv.time}</td>
        <td><strong>Rp ${srv.price.toLocaleString('id-ID')}</strong></td>
        <td>
          <div class="d-flex gap-2">
            <button class="btn btn-secondary btn-sm" onclick="openEditServiceModal('${srv.id}')"><i class="fa-regular fa-pen-to-square"></i></button>
            <button class="btn btn-danger btn-sm" onclick="deleteService('${srv.id}')"><i class="fa-regular fa-trash-can"></i></button>
          </div>
        </td>
      </tr>
    `);
  });
}

function openAddServiceModal() {
  document.getElementById('service-crud-form').reset();
  document.getElementById('srv-id').value = '';
  document.getElementById('srv-modal-title').innerText = 'Tambah Layanan Baru';
  document.getElementById('service-crud-modal').classList.add('active');
}

function openEditServiceModal(id) {
  const srv = services.find(s => s.id === id);
  if (!srv) return;

  document.getElementById('srv-id').value = srv.id;
  document.getElementById('srv-name').value = srv.name;
  document.getElementById('srv-desc').value = srv.desc;
  document.getElementById('srv-time').value = srv.time;
  document.getElementById('srv-price').value = srv.price;

  document.getElementById('srv-modal-title').innerText = 'Ubah Detail Layanan';
  document.getElementById('service-crud-modal').classList.add('active');
}

document.getElementById('service-crud-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const id = document.getElementById('srv-id').value;
  const name = document.getElementById('srv-name').value.trim();
  const desc = document.getElementById('srv-desc').value.trim() || '-';
  const time = document.getElementById('srv-time').value.trim();
  const price = parseInt(document.getElementById('srv-price').value);

  if (id) {
    // Edit Mode
    const index = services.findIndex(s => s.id === id);
    if (index !== -1) {
      services[index] = { id, name, desc, time, price };
    }
  } else {
    // Add Mode
    const newId = 'srv-' + (services.length + 1);
    services.push({ id: newId, name, desc, time, price });
  }

  // Save changes
  localStorage.setItem('sibeen_services', JSON.stringify(services));

  // Reload views
  renderAdminServicesTable();
  renderCustomerServices();

  closeModal('service-crud-modal');
  alert('Layanan berhasil disimpan!');
});

function deleteService(id) {
  if (!confirm('Apakah Anda yakin ingin menghapus layanan ini?')) return;

  services = services.filter(s => s.id !== id);
  localStorage.setItem('sibeen_services', JSON.stringify(services));

  renderAdminServicesTable();
  renderCustomerServices();
}

// ================= ADMIN: 5. VERIFIKASI PEMBAYARAN =================
function renderAdminPaymentsTable() {
  const tbody = document.getElementById('admin-payments-table-body');
  tbody.innerHTML = '';

  orders.forEach(o => {
    // Only display verify candidates or historical proofs
    if (o.payment === 'Belum Bayar' && !o.proofUrl) return;

    let payClass = 'badge-danger';
    if (o.payment === 'Lunas') payClass = 'badge-success';
    if (o.payment === 'Menunggu Verifikasi') payClass = 'badge-warning';

    const proofLink = o.proofUrl 
      ? `<a href="#" onclick="viewPaymentProof('${o.proofUrl}')"><i class="fa-regular fa-image"></i> Lihat Bukti</a>`
      : `<span style="color: var(--text-muted);">Tidak Ada</span>`;

    let verifyActionBtn = '';
    if (o.payment === 'Menunggu Verifikasi') {
      verifyActionBtn = `
        <div class="d-flex gap-2">
          <button class="btn btn-success btn-sm" onclick="approvePayment('${o.id}')"><i class="fa-solid fa-circle-check"></i> Terima</button>
          <button class="btn btn-danger btn-sm" onclick="rejectPayment('${o.id}')"><i class="fa-solid fa-circle-xmark"></i> Tolak</button>
        </div>
      `;
    } else {
      verifyActionBtn = `<span style="color: var(--text-muted); font-size:12px;">Selesai Terverifikasi</span>`;
    }

    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.name}</td>
        <td><strong>Rp ${o.price.toLocaleString('id-ID')}</strong></td>
        <td>${o.proofUrl ? 'QRIS / Bank Transfer' : 'Tunai'}</td>
        <td>${proofLink}</td>
        <td><span class="badge ${payClass}">${o.payment}</span></td>
        <td>${verifyActionBtn}</td>
      </tr>
    `);
  });
}

function viewPaymentProof(url) {
  // Use simple modal popup
  const win = window.open();
  win.document.write(`<img src="${url}" alt="Bukti Transfer" style="max-width: 100%; max-height: 100vh; display: block; margin: 20px auto;">`);
}

function approvePayment(id) {
  const index = orders.findIndex(o => o.id === id);
  if (index === -1) return;

  orders[index].payment = 'Lunas';
  
  // Also advance order status to 'Antrian' if it was 'Booking Dibuat' or 'Menunggu Konfirmasi'
  if (['Booking Dibuat', 'Menunggu Konfirmasi'].includes(orders[index].status)) {
    orders[index].status = 'Antrian';
    orders[index].timeline.push({ step: 'Antrian', time: new Date().toISOString() });
  }

  orders[index].dateUpdated = new Date().toISOString();

  localStorage.setItem('sibeen_orders', JSON.stringify(orders));

  renderAdminPaymentsTable();
  renderAdminDashboard();
  alert('Pembayaran pesanan ' + id + ' berhasil diverifikasi!');
}

function rejectPayment(id) {
  if (!confirm('Apakah Anda yakin ingin menolak pembayaran ini?')) return;

  const index = orders.findIndex(o => o.id === id);
  if (index === -1) return;

  orders[index].payment = 'Belum Bayar';
  orders[index].proofUrl = null;
  orders[index].dateUpdated = new Date().toISOString();

  localStorage.setItem('sibeen_orders', JSON.stringify(orders));

  renderAdminPaymentsTable();
  renderAdminDashboard();
  alert('Pembayaran pesanan ' + id + ' ditolak.');
}

// ================= ADMIN: 6. LAPORAN TRANSAKSI =================
let filteredReportOrders = [];

function initLaporanView() {
  const today = new Date();
  
  // Set default dates to first day of current month to today
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
  const lastDay = today.toISOString().split('T')[0];

  document.getElementById('report-start-date').value = firstDay;
  document.getElementById('report-end-date').value = lastDay;

  generateReportData();
}

function generateReportData() {
  const start = document.getElementById('report-start-date').value;
  const end = document.getElementById('report-end-date').value;
  const statusFilter = document.getElementById('report-status-filter').value;

  // Filter orders matching criteria
  filteredReportOrders = orders.filter(o => {
    const orderDate = getLocalDateString(o.dateCreated);
    const matchesStart = !start || orderDate >= start;
    const matchesEnd = !end || orderDate <= end;
    
    let matchesStatus = true;
    if (statusFilter === 'Selesai') matchesStatus = o.status === 'Selesai';
    if (statusFilter === 'Belum Selesai') matchesStatus = o.status !== 'Selesai';

    return matchesStart && matchesEnd && matchesStatus;
  });

  // Calculate Lunas vs Piutang (Belum Bayar/Verif)
  let totalLunas = 0;
  let totalReceivables = 0;

  filteredReportOrders.forEach(o => {
    if (o.payment === 'Lunas') {
      totalLunas += o.price;
    } else {
      totalReceivables += o.price;
    }
  });

  // Render text stats
  document.getElementById('report-summary-orders').innerText = `${filteredReportOrders.length} Pesanan`;
  document.getElementById('report-summary-revenue').innerText = 'Rp ' + totalLunas.toLocaleString('id-ID');
  document.getElementById('report-summary-receivable').innerText = 'Rp ' + totalReceivables.toLocaleString('id-ID');

  // Set selected period label
  const labelPeriod = (start && end) ? `Periode: ${start} s.d ${end}` : 'Periode: Semua Waktu';
  document.getElementById('report-selected-date-range').innerText = labelPeriod;

  // Set printing date
  document.getElementById('report-print-date').innerText = formatDate(new Date().toISOString());

  // Render Table
  const tbody = document.getElementById('report-table-body');
  tbody.innerHTML = '';

  if (filteredReportOrders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="color: var(--text-muted); padding: 30px;">Tidak ada transaksi pada periode terpilih.</td></tr>`;
    return;
  }

  filteredReportOrders.forEach(o => {
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td style="padding: 10px 16px; font-size:12.5px;">${getLocalDateString(o.dateCreated)}</td>
        <td style="padding: 10px 16px; font-size:12.5px;"><strong>${o.id}</strong></td>
        <td style="padding: 10px 16px; font-size:12.5px;">${o.name}</td>
        <td style="padding: 10px 16px; font-size:12.5px;">${o.merk} (${o.warna})</td>
        <td style="padding: 10px 16px; font-size:12.5px;">${o.serviceName}</td>
        <td style="padding: 10px 16px; font-size:12.5px;"><span class="badge ${o.payment === 'Lunas' ? 'badge-success' : 'badge-danger'}" style="font-size:9px; padding:3px 8px;">${o.payment}</span></td>
        <td style="padding: 10px 16px; font-size:12.5px; text-align: right;"><strong>Rp ${o.price.toLocaleString('id-ID')}</strong></td>
      </tr>
    `);
  });
}

function resetReportFilter() {
  document.getElementById('report-status-filter').value = '';
  initLaporanView();
}

function printReportDocument() {
  // Use target print layout styling override natively by compiling print window
  const printContent = document.getElementById('printable-report-area').innerHTML;
  const originalContent = document.body.innerHTML;

  // Compile styled document wrapper to prevent sidebar and headers on printing
  const win = window.open('', '', 'height=700,width=900');
  win.document.write(`
    <html>
      <head>
        <title>Laporan Transaksi Sibeen</title>
        <style>
          body { font-family: 'Poppins', sans-serif; color: #1f2937; padding: 40px; line-height: 1.5; }
          .report-header-layout { display: flex; justify-content: space-between; border-bottom: 2px solid #1f2937; padding-bottom: 10px; margin-bottom: 24px; }
          .report-title h2 { font-size: 20px; font-weight: 800; color: #1e3a8a; margin: 0; }
          .report-title p { font-size: 13px; color: #4b5563; margin: 4px 0 0 0; }
          .report-meta-info { text-align: right; font-size: 12px; }
          .report-meta-info p { margin: 2px 0; }
          .admin-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          .admin-table th { background-color: #f1f5f9; padding: 10px 14px; font-size: 11px; text-transform: uppercase; border: 1px solid #cbd5e1; text-align: left; }
          .admin-table td { padding: 10px 14px; font-size: 12px; border: 1px solid #cbd5e1; }
          .badge { display: inline-block; padding: 2px 8px; border-radius: 20px; font-size: 9px; font-weight: bold; text-transform: uppercase; border: 1px solid #cbd5e1; }
          .badge-success { background-color: #f0fdf4; color: #22c55e; }
          .badge-danger { background-color: #fef2f2; color: #ef4444; }
          .text-center { text-align: center; }
        </style>
      </head>
      <body>
        ${printContent}
        <script>
          window.onload = function() {
            window.print();
            window.close();
          }
        </script>
      </body>
    </html>
  `);
  win.document.close();
}

function exportReportToExcel() {
  if (filteredReportOrders.length === 0) {
    alert('Tidak ada data untuk diexport!');
    return;
  }

  // Create CSV String
  let csvContent = 'data:text/csv;charset=utf-8,';
  
  // Headers
  csvContent += 'Tanggal,Kode Pesanan,Pelanggan,Sepatu,Layanan,Pembayaran,Total Biaya\n';

  filteredReportOrders.forEach(o => {
    const row = [
      getLocalDateString(o.dateCreated),
      o.id,
      `"${o.name}"`,
      `"${o.merk} (${o.warna})"`,
      `"${o.serviceName}"`,
      o.payment,
      o.price
    ].join(',');
    csvContent += row + '\n';
  });

  // Download Action
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Laporan_Transaksi_Sibeen_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  
  link.click();
  document.body.removeChild(link);
}

// ================= ADMIN: 7. PENGATURAN TOKO =================
function initSettingsView() {
  updateBrandInfo();
}

// Settings changes upload listener for QRIS
document.getElementById('set-qris-file').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    settings.qrisUrl = event.target.result;
    document.getElementById('settings-qris-preview').src = settings.qrisUrl;
  };
  reader.readAsDataURL(file);
});

// Save settings submit
document.getElementById('settings-form').addEventListener('submit', function(e) {
  e.preventDefault();

  settings.shopName = document.getElementById('set-shop-name').value.trim();
  settings.phone = document.getElementById('set-phone').value.trim();
  settings.email = document.getElementById('set-email').value.trim();
  settings.address = document.getElementById('set-address').value.trim();

  // Save changes
  localStorage.setItem('sibeen_settings', JSON.stringify(settings));

  // Update real-time views
  updateBrandInfo();

  alert('Pengaturan toko berhasil disimpan!');
});

// ================= FAQ ANIMATION TRIGGERS =================
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const parent = q.parentElement;
    const isActive = parent.classList.contains('active');

    // Close all FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });

    if (!isActive) {
      parent.classList.add('active');
    }
  });
});

// ================= INITIAL RUNNERS =================
window.addEventListener('DOMContentLoaded', () => {
  // Check if admin is currently authenticated in session
  const isAdminAuth = sessionStorage.getItem('sibeen_admin_authenticated');
  if (isAdminAuth === 'true') {
    navigateTo('admin');
  } else {
    navigateTo('home');
  }

  // Populate dynamic menus
  renderCustomerServices();
  renderCustomerTestimonials();
  updateBrandInfo();

  // Handle mobile toggle clicks
  document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('mobile-active');
  });
});
