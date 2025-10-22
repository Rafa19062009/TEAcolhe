  // Torna o card clicável para navegar para a página definida em data-link
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      const link = card.getAttribute('data-link');
      if (link) {
        window.location.href = link;
      } else {
        alert('Página não encontrada para este card');
      }
    });
  });

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      const link = card.dataset.link;
      if (link) window.location.href = link;
    });
  });
});