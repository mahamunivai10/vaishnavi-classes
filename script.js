// IMPORTANT: Replace this with the institute's WhatsApp number, including country code, digits only.
const WHATSAPP_NUMBER = "919960736780";
const messageFor = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
document.querySelectorAll(".menu-btn").forEach(button => button.addEventListener("click", () => {
  const nav = document.querySelector(".nav");
  const isOpen = nav.classList.toggle("open");
  button.setAttribute("aria-expanded", String(isOpen));
  button.textContent = isOpen ? "✕" : "☰";
}));
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".nav").classList.remove("open");
  const btn = document.querySelector(".menu-btn");
  if (btn) { btn.textContent = "☰"; btn.setAttribute("aria-expanded", "false"); }
}));
document.getElementById("year").textContent = new Date().getFullYear();
["direct-wa", "float-wa"].forEach(id => {
  const link = document.getElementById(id);
  link.href = messageFor("Hello Vaishnavi Classes. I would like to know more about admissions and courses.");
});
document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add your WhatsApp number in script.js before using the enquiry form.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = `Hello Vaishnavi Classes! I would like to enquire about admission.\\nName: ${data.get("name")}\\nMobile: ${data.get("mobile")}\\nStudent's class/course: ${data.get("class")}\\nMessage: ${data.get("message") || "Please share more details."}`;
  window.open(messageFor(message), "_blank", "noopener");
});
// Render the file-based gallery from gallery-data.js.
(function renderFileGallery(){
  const photoRoot = document.getElementById('photo-gallery');
  const videoRoot = document.getElementById('video-gallery');
  const testimonialRoot = document.getElementById('testimonial-gallery');
  if (!photoRoot || !videoRoot || !testimonialRoot) return;

  const addEmpty = (root, message) => {
    const note = document.createElement('div');
    note.className = 'empty-gallery';
    note.textContent = message;
    root.appendChild(note);
  };

  if (Array.isArray(CLASS_PHOTOS) && CLASS_PHOTOS.length) {
    CLASS_PHOTOS.forEach(item => {
      const figure = document.createElement('figure');
      figure.className = 'gallery-photo';
      const img = document.createElement('img');
      img.src = item.src; img.alt = item.caption || 'Vaishnavi Classes photo'; img.loading = 'lazy';
      const caption = document.createElement('figcaption');
      caption.textContent = item.caption || 'Vaishnavi Classes';
      figure.append(img, caption); photoRoot.appendChild(figure);
    });
  } else addEmpty(photoRoot, 'Photos will appear here. Add image paths in gallery-data.js.');

  if (Array.isArray(CLASS_VIDEOS) && CLASS_VIDEOS.length) {
    CLASS_VIDEOS.forEach(item => {
      const card = document.createElement('article'); card.className = 'video-card';
      const video = document.createElement('video'); video.controls = true; video.preload = 'metadata';
      video.src = item.src;
      const title = document.createElement('h4'); title.textContent = item.title || 'Class video';
      card.append(video, title); videoRoot.appendChild(card);
    });
  } else addEmpty(videoRoot, 'Videos will appear here. Add video paths in gallery-data.js.');

  if (Array.isArray(CLASS_TESTIMONIALS) && CLASS_TESTIMONIALS.length) {
    CLASS_TESTIMONIALS.forEach(item => {
      const card = document.createElement('article'); card.className = 'testimonial-card';
      const mark = document.createElement('div'); mark.className = 'quote-mark'; mark.textContent = '“';
      const quote = document.createElement('blockquote'); quote.textContent = item.quote || '';
      const name = document.createElement('strong'); name.textContent = item.name || 'Student / Parent';
      const role = document.createElement('small'); role.textContent = item.role || '';
      card.append(mark, quote, name, role); testimonialRoot.appendChild(card);
    });
  } else addEmpty(testimonialRoot, 'Approved testimonials will appear here. Add them in gallery-data.js.');
})();
