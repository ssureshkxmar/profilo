// DIGITAL CLOCK
function updateClock() {
  const clockEl = document.getElementById("digitalClock");
  if (!clockEl) return;
  const now = new Date();
  clockEl.textContent =
    `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
}
setInterval(updateClock, 1000);
updateClock();

// THEME TOGGLE
const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
  themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
    themeBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light" : "🌙 Dark";
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  };
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light";
  }
}

// SCROLL TO TOP
const scrollBtn = document.getElementById("scrollTopBtn");
if (scrollBtn) {
  window.onscroll = function () {
    if (document.body.scrollTop > 240 || document.documentElement.scrollTop > 240) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  };
  scrollBtn.onclick = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); }
}

// GALLERY TOGGLE
const galleryBtn = document.getElementById("galleryBtn");
const gallerySection = document.getElementById("gallery-section");
if (galleryBtn && gallerySection) {
  galleryBtn.onclick = function () {
    gallerySection.classList.toggle("active");
    if (gallerySection.classList.contains("active")) {
      gallerySection.scrollIntoView({ behavior: "smooth" });
    }
  }
}

// MODAL GALLERY (Full Image Preview + Download)
const galleryImgs = document.querySelectorAll('.gallery-thumb');
const modal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');
const downloadLink = document.getElementById('downloadLink');
const closeModal = document.getElementById('closeModal');

if (modal && modalImg && downloadLink && closeModal) {
  galleryImgs.forEach((img) => {
    img.addEventListener('click', function () {
      const src = this.getAttribute('data-full');
      modalImg.src = src;
      modal.style.display = 'flex';
      modal.classList.add('active');
      downloadLink.href = src;
      let name = src.split('/').pop() || 'download.jpg';
      downloadLink.setAttribute('download', name);
    });
  });

  const closeModalHandler = () => {
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 110);
    modalImg.src = '';
    downloadLink.href = '';
  };

  closeModal.onclick = closeModalHandler;
  modal.onclick = function (e) {
    if (e.target === modal) closeModalHandler();
  };

  window.addEventListener('keydown', function (e) {
    if (modal.classList.contains('active') && (e.key === 'Escape' || e.key === 'Esc'))
      closeModalHandler();
  });
}

// CONTACT MODAL CODE
const contactBtn = document.getElementById("contactBtn");
const contactModal = document.getElementById("contactModal");
const closeContactModal = document.getElementById("closeContactModal");
const contactForm = document.getElementById("contactForm");
const successModal = document.getElementById("successModal");

if (contactBtn && contactModal && closeContactModal && contactForm && successModal) {
  contactBtn.onclick = function () {
    contactModal.classList.add("active");
  };
  closeContactModal.onclick = function () {
    contactModal.classList.remove("active");
    contactForm.reset();
  };
  contactModal.onclick = function (e) {
    if (e.target === contactModal) {
      contactModal.classList.remove("active");
      contactForm.reset();
    }
  };

  contactForm.onsubmit = function (e) {
    e.preventDefault();
    // Compose WhatsApp message
    const name = document.getElementById("contactName").value.trim();
    const number = document.getElementById("contactNumber").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    
    // Simple validation (though HTML5 handles most)
    if(!name || !number || !message) return;

    let msg = "Name: " + encodeURIComponent(name) + "%0ANumber: " + encodeURIComponent(number) + "%0AMessage: " + encodeURIComponent(message);
    let waUrl = `https://wa.me/918925427760?text=${msg}`;
    
    // Open WhatsApp with prefilled message
    window.open(waUrl, '_blank');
    
    // Show success modal, close contact modal, reset
    contactModal.classList.remove('active');
    successModal.style.display = 'flex';
    setTimeout(function () {
      successModal.style.display = 'none';
    }, 1500);
    contactForm.reset();
  }
}
