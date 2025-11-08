document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById('menu-btn');
  const sidebar = document.getElementById('sidebar');

  // Abre/fecha o menu lateral
  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });

  // Fecha o menu ao clicar em um link
  const links = sidebar.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      sidebar.classList.remove('active');
    });
  });
});