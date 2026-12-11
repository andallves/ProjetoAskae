import { initMenu } from './menu.js';
import { initContactForm } from './contact.js';

/** Mantém o ano do rodapé sempre atualizado */
export function setCurrentYear(doc = document, now = new Date()) {
  doc.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = String(now.getFullYear());
  });
}

initMenu();
initContactForm();
setCurrentYear();
