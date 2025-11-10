// Common JavaScript functionality shared across all pages

// Toggle mobile menu
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.enviro-menu-btn');
  const nav = document.querySelector('.enviro-nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }
});
