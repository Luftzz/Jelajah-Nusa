// ===== DATA PAKET WISATA =====
const packages = {
  bali: {
    title: 'Bali', location: 'BALI · 3 HARI 2 MALAM', duration: '3 Hari 2 Malam', price: 'Rp2.450.000', amount: 2450000,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85',
    description: 'Nikmati sisi Bali yang paling menyenangkan: pantai, pura, kuliner lokal, dan matahari terbenam. Rencana perjalanan dibuat santai supaya kamu tetap punya waktu menikmati setiap tempat.',
    includes: ['Transportasi lokal selama tur', 'Penginapan 2 malam', 'Tiket masuk destinasi dalam itinerary', 'Pemandu lokal dan air mineral']
  },
  bromo: {
    title: 'Bromo', location: 'JAWA TIMUR · 2 HARI 1 MALAM', duration: '2 Hari 1 Malam', price: 'Rp1.350.000', amount: 1350000,
    image: 'https://i.pinimg.com/1200x/66/06/a3/6606a330b68dea492f2bc4a0b0bcd77e.jpg',
    description: 'Berangkat dini hari untuk menyambut matahari terbit dari kawasan Bromo, lalu lanjut menjelajahi lautan pasir dan kawah. Cocok untuk perjalanan singkat yang penuh pemandangan.',
    includes: ['Jeep 4WD untuk sunrise tour', 'Penginapan 1 malam', 'Tiket masuk kawasan Bromo', 'Pemandu dan transportasi lokal']
  },
  raja: {
    title: 'Raja Ampat', location: 'PAPUA BARAT DAYA · 4 HARI 3 MALAM', duration: '4 Hari 3 Malam', price: 'Rp5.750.000', amount: 5750000,
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=720&q=85',
    description: 'Jelajahi gugusan pulau Raja Ampat lewat perjalanan perahu, snorkeling di perairan jernih, dan singgah di sudut-sudut alam yang sulit dilupakan.',
    includes: ['Perahu untuk island hopping', 'Penginapan 3 malam', 'Peralatan snorkeling dasar', 'Pemandu lokal dan makan selama tur']
  },
  bajo: {
    title: 'Labuan Bajo', location: 'NUSA TENGGARA TIMUR · 3 HARI 2 MALAM', duration: '3 Hari 2 Malam', price: 'Rp3.950.000', amount: 3950000,
    image: 'https://i.pinimg.com/1200x/2b/1a/fb/2b1afb38507030cf122fe4af4716df9b.jpg',
    description: 'Berlayar dari Labuan Bajo untuk melihat pulau-pulau eksotis, menikmati pemandangan laut, dan mengunjungi habitat Komodo bersama pemandu berpengalaman.',
    includes: ['Sailing trip dan transportasi lokal', 'Penginapan 2 malam', 'Tiket masuk Pulau Komodo', 'Pemandu, makan siang, dan air mineral']
  }
};

// ===== CERITA DESTINASI =====
const destinationStories = {
  bali: 'Bali adalah perpaduan harmonis antara panorama alam tropis yang memukau dan warisan budaya yang hidup dalam keseharian masyarakatnya. Dijuluki sebagai Pulau Dewata, keindahan Bali tidak hanya terletak pada bentang alamnya yang beragam, tetapi juga pada suasana spiritual dan keramahan penduduk lokal yang membuat setiap sudutnya terasa istimewa.',
  raja: 'Raja Ampat adalah gugusan kepulauan tropis di ujung barat Papua yang dijuluki sebagai surga terakhir di bumi karena keindahan gugusan pulau karst dan kekayaan bawah lautnya yang mendunia. Wilayah ini terdiri dari empat pulau utama—Waigeo, Batanta, Salawati, dan Misool—yang dikelilingi lebih dari 1.500 pulau kecil dengan perairan jernih berwarna biru kehijauan.',
  bromo: 'Gunung Bromo adalah keajaiban alam vulkanik di Jawa Timur yang menawarkan lanskap dramatis berupa hamparan lautan pasir luas, kawah aktif yang mengepul, serta panorama matahari terbit di atas lautan awan. Berada di kawasan Taman Nasional Bromo Tengger Semeru, keindahan tempat ini terasa magis karena memadukan pemandangan pegunungan yang kontras dengan tradisi spiritual masyarakat Tengger.',
  bajo: 'Labuan Bajo adalah gerbang utama menuju keajaiban alam di ujung barat Pulau Flores, Nusa Tenggara Timur, yang memadukan panorama perbukitan eksotis, laut biru jernih, dan habitat satwa purba komodo. Dahulu merupakan desa nelayan yang tenang, kini Labuan Bajo dikenal luas sebagai destinasi bahari kelas dunia tempat gugusan pulau kering nan dramatis bertemu dengan kekayaan bawah laut yang memukau.'
};

// ===== JENDELA DETAIL DAN PESAN =====
const modalElement = document.querySelector('#package-modal');
const packageModal = new bootstrap.Modal(modalElement);
const newsModal = new bootstrap.Modal(document.querySelector('#news-modal'));
const toastElement = document.querySelector('#site-toast');
const siteToast = new bootstrap.Toast(toastElement, { delay: 3800 });
let selectedPackage = '';

function showToast(message) {
  document.querySelector('#toast-message').textContent = message;
  siteToast.show();
}

function openPackage(key) {
  const item = packages[key];
  if (!item) return;
  selectedPackage = key;
  document.querySelector('#modal-image').src = item.image;
  document.querySelector('#modal-image').alt = item.title;
  document.querySelector('#modal-location').textContent = item.location;
  document.querySelector('#modal-title').textContent = item.title;
  document.querySelector('#modal-description').textContent = item.description;
  document.querySelector('#modal-duration').textContent = item.duration;
  document.querySelector('#modal-price').textContent = item.price;
  const includes = document.querySelector('#modal-includes');
  includes.replaceChildren(...item.includes.map((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  packageModal.show();
}

function openStory(key) {
  const item = packages[key];
  if (!item || !destinationStories[key]) return;
  document.querySelector('#news-modal-image').src = item.image;
  document.querySelector('#news-modal-image').alt = item.title;
  document.querySelector('#news-modal-location').textContent = item.location.replace(/\s·\s.*$/, '');
  document.querySelector('#news-modal-title').textContent = item.title;
  document.querySelector('#news-modal-description').textContent = destinationStories[key];
  newsModal.show();
}

// ===== TOMBOL DETAIL PAKET DAN CERITA DESTINASI =====
document.querySelectorAll('.detail-button').forEach((button) => {
  button.addEventListener('click', () => openPackage(button.dataset.package));
});

document.querySelector('#modal-book').addEventListener('click', () => {
  const item = packages[selectedPackage];
  if (!item) return;
  const bookingSelect = document.querySelector('#booking-package');
  bookingSelect.value = item.title;
  bookingSelect.dispatchEvent(new Event('change'));
  packageModal.hide();
  // ===== FORMULIR PEMESANAN =====
document.querySelector('#booking-form').scrollIntoView({ behavior: 'smooth', block: 'center' });
  document.querySelector('#booking-name').focus({ preventScroll: true });
  showToast(`${item.title} dipilih. Lengkapi detail perjalanan untuk mengirim simulasi pemesanan.`);
});

// ===== TOMBOL PENCARIAN PERJALANAN =====
document.querySelector('.search-button')?.addEventListener('click', (event) => {
  event.preventDefault();
  const destination = document.querySelector('#destination-select')?.value;
  const matchingKey = { Bali: 'bali', Bromo: 'bromo', 'Raja Ampat': 'raja', 'Labuan Bajo': 'bajo' }[destination];
  document.querySelector('#packages').scrollIntoView({ behavior: 'smooth' });
  if (matchingKey) {
    window.setTimeout(() => {
      const button = document.querySelector(`.detail-button[data-package="${matchingKey}"]`);
      button.closest('.package-card').classList.add('package-highlight');
      window.setTimeout(() => button.closest('.package-card').classList.remove('package-highlight'), 1600);
    }, 450);
  }
});

// ===== PILIHAN URUTAN DESTINASI =====
const destinationCards = [...document.querySelectorAll('.destination-card')];
const destinationGrid = document.querySelector('#destination-grid');
const destinationIndicators = [...document.querySelectorAll('[data-destination-slide]')];

destinationGrid.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-story]');
  if (!trigger) return;
  event.preventDefault();
  openStory(trigger.dataset.story);
});

destinationIndicators.forEach((indicator) => {
  indicator.addEventListener('click', () => {
    const slideIndex = Number(indicator.dataset.destinationSlide);
    const reorderedCards = [...destinationCards.slice(slideIndex), ...destinationCards.slice(0, slideIndex)];

    destinationGrid.classList.add('is-changing-slide');
    window.setTimeout(() => {
      destinationGrid.replaceChildren(...reorderedCards);
      destinationGrid.classList.remove('is-changing-slide');
    }, 140);

    destinationIndicators.forEach((button, index) => {
      const isActive = index === slideIndex;
      button.classList.toggle('active', isActive);
      if (isActive) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  });
});

// ===== FORMULIR PEMESANAN =====
// ===== TOTAL HARGA PEMESANAN =====
const bookingForm = document.querySelector('#booking-form');
const bookingPackage = document.querySelector('#booking-package');
const bookingGuests = document.querySelector('#booking-guests');
const bookingTotal = document.querySelector('#booking-total');
const bookingTotalDetail = document.querySelector('#booking-total-detail');
const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

function updateBookingTotal() {
  const selected = Object.values(packages).find((item) => item.title === bookingPackage.value);
  const guests = Number(bookingGuests.value);
  const validGuests = Number.isInteger(guests) && guests > 0;
  bookingTotal.textContent = rupiah.format(selected && validGuests ? selected.amount * guests : 0);
  bookingTotalDetail.textContent = !selected
    ? 'Pilih paket untuk melihat total.'
    : !validGuests
      ? 'Masukkan jumlah orang minimal 1.'
      : `${rupiah.format(selected.amount)} × ${guests} orang`;
}

bookingPackage.addEventListener('change', updateBookingTotal);
bookingGuests.addEventListener('input', updateBookingTotal);
bookingForm.addEventListener('reset', () => window.setTimeout(updateBookingTotal, 0));
updateBookingTotal();
document.querySelector('#booking-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const guestName = document.querySelector('#booking-name').value.trim();
  const packageName = document.querySelector('#booking-package').value;
  const travelDate = new Date(`${document.querySelector('#booking-date').value}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const location = packageName;
  const guests = document.querySelector('#booking-guests').value;
  document.querySelector('#booking-feedback').textContent = `Terima kasih, ${guestName}. Permintaan ${packageName} ke ${location} pada ${travelDate} untuk ${guests} orang berhasil disimulasikan.`;
  showToast('Permintaan pemesanan berhasil disimulasikan. Tim kami akan menghubungi kamu.');
  form.reset();
});

// ===== PEMERIKSAAN FORMULIR KONTAK =====
const contactForm = document.querySelector('#contact-form');
const contactFields = [
  { input: document.querySelector('#contact-name'), message: 'Nama lengkap wajib diisi.' },
  { input: document.querySelector('#contact-email'), message: 'Masukkan alamat email yang valid.' },
  { input: document.querySelector('#contact-subject'), message: 'Subjek wajib diisi.' },
  { input: document.querySelector('#contact-message'), message: 'Pesan wajib diisi.' }
];

contactFields.forEach(({ input }) => {
  input.addEventListener('input', () => {
    input.classList.remove('invalid-field');
    input.nextElementSibling.textContent = '';
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;
  contactFields.forEach(({ input, message }) => {
    const error = input.nextElementSibling;
    let fieldMessage = '';
    if (!input.value.trim()) fieldMessage = message;
    else if (input.type === 'email' && !input.validity.valid) fieldMessage = 'Format email belum benar.';
    error.textContent = fieldMessage;
    input.classList.toggle('invalid-field', Boolean(fieldMessage));
    if (fieldMessage) valid = false;
  });

  if (!valid) {
    document.querySelector('.invalid-field').focus();
    document.querySelector('#contact-feedback').textContent = '';
    return;
  }

  const senderName = document.querySelector('#contact-name').value.trim();
  document.querySelector('#contact-feedback').textContent = `Terima kasih, ${senderName}. Pesanmu berhasil dikirim (simulasi).`;
  showToast('Pesan berhasil dikirim. Terima kasih sudah menghubungi JelajahNusa.');
  contactForm.reset();
});

// ===== GALERI FOTO BERGERAK =====
const galleryTrack = document.querySelector('#galleryTrack');
const galleryNext = document.querySelector('.gallery-next');
const galleryPrev = document.querySelector('.gallery-prev');

if (galleryTrack) {
  const getStep = () => {
    const firstSlide = galleryTrack.querySelector('.gallery-slide');
    if (!firstSlide) return galleryTrack.clientWidth;
    const styles = window.getComputedStyle(galleryTrack);
    return firstSlide.getBoundingClientRect().width + parseFloat(styles.columnGap || styles.gap || 0);
  };

  const slideNext = () => {
    const atEnd = galleryTrack.scrollLeft + galleryTrack.clientWidth >= galleryTrack.scrollWidth - 2;
    galleryTrack.scrollTo({ left: atEnd ? 0 : galleryTrack.scrollLeft + getStep(), behavior: 'smooth' });
  };

  const slidePrevious = () => {
    const atStart = galleryTrack.scrollLeft <= 2;
    galleryTrack.scrollTo({ left: atStart ? galleryTrack.scrollWidth : galleryTrack.scrollLeft - getStep(), behavior: 'smooth' });
  };

  galleryNext?.addEventListener('click', slideNext);
  galleryPrev?.addEventListener('click', slidePrevious);

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.setInterval(slideNext, 4500);
  }
}


// ===== TOMBOL KEMBALI KE ATAS =====
const backToTopButton = document.querySelector('.back-to-top');
if (backToTopButton) {
  const updateBackToTopVisibility = () => {
    backToTopButton.classList.toggle('is-visible', window.scrollY > 400);
  };
  window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== NOMOR TELEPON: HANYA ANGKA =====
const bookingPhone = document.querySelector('#booking-phone');
bookingPhone?.addEventListener('input', () => {
  bookingPhone.value = bookingPhone.value.replace(/[^0-9]/g, '');
});
