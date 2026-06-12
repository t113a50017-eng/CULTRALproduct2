const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a');
const backToTop = document.querySelector('.back-to-top');
const thumbButtons = document.querySelectorAll('.thumb');
const mainPreview = document.getElementById('mainPreview');

function toggleMenu() {
  siteNav.classList.toggle('open');
}

function closeMenu() {
  siteNav.classList.remove('open');
}

function handleNavLinkClick(event) {
  event.preventDefault();
  const targetId = event.currentTarget.getAttribute('href');
  const target = document.querySelector(targetId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  closeMenu();
}

function handleThumbClick(event) {
  const button = event.currentTarget;
  const imageUrl = button.dataset.img;
  if (!imageUrl) return;
  mainPreview.src = imageUrl;
  thumbButtons.forEach((thumb) => thumb.classList.remove('active'));
  button.classList.add('active');
}

function handleScroll() {
  if (window.scrollY > 450) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

menuToggle.addEventListener('click', toggleMenu);
navLinks.forEach((link) => link.addEventListener('click', handleNavLinkClick));
thumbButtons.forEach((thumb) => thumb.addEventListener('click', handleThumbClick));
backToTop.addEventListener('click', scrollToTop);
window.addEventListener('scroll', handleScroll);
