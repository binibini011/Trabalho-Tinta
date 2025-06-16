document.addEventListener('DOMContentLoaded', () => {
    const heartIcon = document.querySelector('.bi-heart-fill');
    const cores = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink'];
  
    if (heartIcon) {
      heartIcon.addEventListener('mouseenter', () => {
        const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
        heartIcon.style.color = corAleatoria;
      });
  
      heartIcon.addEventListener('mouseleave', () => {
        heartIcon.style.color = '#007bff'; // cor padrão
      });
    }
  });
  