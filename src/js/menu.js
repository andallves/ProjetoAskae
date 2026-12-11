/**
 * Menu lateral (hambúrguer).
 * Abre e fecha pelo botão, fecha com Esc, ao clicar num link ou fora do menu,
 * e mantém aria-expanded sincronizado para leitores de tela.
 */
export function initMenu(doc = document) {
  const button = doc.querySelector('#menu-button');
  const menu = doc.querySelector('#menu');
  if (!button || !menu) return null;

  const bars = button.querySelectorAll('.icon-bar');

  const setOpen = (open) => {
    menu.classList.toggle('menu-show', open);
    bars.forEach((bar) => bar.classList.toggle('open', open));
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  const isOpen = () => menu.classList.contains('menu-show');

  button.addEventListener('click', (event) => {
    event.preventDefault();
    setOpen(!isOpen());
  });

  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  doc.addEventListener('click', (event) => {
    if (isOpen() && !menu.contains(event.target)) setOpen(false);
  });

  return { open: () => setOpen(true), close: () => setOpen(false), isOpen };
}
