// Временный переключатель слоя чертежа для предпросмотра.
const planToggle = document.querySelector('[data-plan-toggle]');
const pageRoot = document.documentElement;

planToggle.hidden = false;
planToggle.addEventListener('click', () => {
  const hidden = pageRoot.toggleAttribute('data-plan-hidden');
  planToggle.setAttribute('aria-pressed', String(!hidden));
});
