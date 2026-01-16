document.addEventListener('DOMContentLoaded', () => {
  const projectCards = document.querySelectorAll('.project-card');
  const modals = document.querySelectorAll('.modal');

  // Open modal
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const targetModalId = card.dataset.bsTarget;
      const modal = document.querySelector(targetModalId);
      if (modal) modal.style.display = 'flex';
    });
  });

  // Close modal
  modals.forEach(modal => {
    const closeBtn = modal.querySelector('.close');

    closeBtn.addEventListener('click', () => modal.style.display = 'none');

    modal.addEventListener('click', e => {
      if (e.target === modal) modal.style.display = 'none';
    });
  });
});