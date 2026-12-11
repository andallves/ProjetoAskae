import { beforeEach, describe, expect, it } from 'vitest';
import { initMenu } from '../src/js/menu.js';

function render() {
  document.body.innerHTML = `
    <nav id="menu">
      <button id="menu-button" aria-expanded="false">
        <span class="icon-bar"></span><span class="icon-bar"></span><span class="icon-bar"></span>
      </button>
      <ul><li><a href="#sobre">Sobre</a></li></ul>
    </nav>
    <main id="fora"></main>`;
  return {
    button: document.querySelector('#menu-button'),
    menu: document.querySelector('#menu'),
    link: document.querySelector('a'),
    outside: document.querySelector('#fora'),
  };
}

describe('initMenu', () => {
  let el;
  beforeEach(() => {
    el = render();
    initMenu(document);
  });

  it('abre o menu ao clicar no botão e atualiza o aria-expanded', () => {
    el.button.click();
    expect(el.menu.classList.contains('menu-show')).toBe(true);
    expect(el.button.getAttribute('aria-expanded')).toBe('true');
    expect(el.button.getAttribute('aria-label')).toBe('Fechar menu');
    expect([...el.button.querySelectorAll('.icon-bar')].every((bar) => bar.classList.contains('open'))).toBe(true);
  });

  it('fecha ao clicar de novo no botão', () => {
    el.button.click();
    el.button.click();
    expect(el.menu.classList.contains('menu-show')).toBe(false);
    expect(el.button.getAttribute('aria-expanded')).toBe('false');
  });

  it('fecha com a tecla Esc e devolve o foco ao botão', () => {
    el.button.click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(el.menu.classList.contains('menu-show')).toBe(false);
    expect(document.activeElement).toBe(el.button);
  });

  it('fecha ao escolher um link', () => {
    el.button.click();
    el.link.click();
    expect(el.menu.classList.contains('menu-show')).toBe(false);
  });

  it('fecha ao clicar fora do menu', () => {
    el.button.click();
    el.outside.click();
    expect(el.menu.classList.contains('menu-show')).toBe(false);
  });

  it('não quebra quando a página não tem menu', () => {
    document.body.innerHTML = '<p>sem menu</p>';
    expect(initMenu(document)).toBeNull();
  });
});
