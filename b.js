document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('main > section');

  // Функция для отображения только одной целевой секции
  function showSection(targetId) {
    sections.forEach(section => {
      if (`#${section.id}` === targetId) {
        section.style.display = ''; 
      } else {
        section.style.display = 'none'; 
      }
    });
  }

  // Навешиваем событие клика на каждую ссылку в меню
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault(); 


      navLinks.forEach(nav => nav.classList.remove('active'));
      link.classList.add('active');

      const targetId = link.getAttribute('href');
      
      showSection(targetId);
    });
  });


  showSection('#hero');
});