import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { setCurrentYear } from '../src/js/main.js';

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), '../src');
const PAGES = ['index.html', 'about.html', 'contact.html'];

function load(file) {
  const doc = new DOMParser().parseFromString(readFileSync(resolve(SRC, file), 'utf8'), 'text/html');
  return doc;
}

const isLocal = (url) => url && !/^(https?:|mailto:|tel:|#|data:)/.test(url);

describe.each(PAGES)('%s', (file) => {
  const doc = load(file);

  it('aponta só para arquivos locais que existem', () => {
    const refs = [
      ...[...doc.querySelectorAll('[src]')].map((el) => el.getAttribute('src')),
      ...[...doc.querySelectorAll('link[href], a[href]')].map((el) => el.getAttribute('href')),
    ].filter(isLocal);
    const missing = refs.filter((ref) => !existsSync(resolve(SRC, ref)));
    expect(missing).toEqual([]);
  });

  it('tem texto alternativo em todas as imagens', () => {
    const withoutAlt = [...doc.querySelectorAll('img')].filter((img) => !img.hasAttribute('alt'));
    expect(withoutAlt).toHaveLength(0);
  });

  it('tem exatamente um título principal', () => {
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
  });

  it('marca no menu a página atual', () => {
    const current = doc.querySelector('[aria-current="page"]');
    expect(current?.getAttribute('href')).toBe(file);
    expect(current?.closest('li')?.classList.contains('active')).toBe(true);
  });

  it('não usa o atributo alt em links nem links de contato vazios', () => {
    expect(doc.querySelectorAll('a[alt]')).toHaveLength(0);
    const contactLinks = [...doc.querySelectorAll('.footer-contact-item a')];
    expect(contactLinks.every((a) => a.getAttribute('href') !== '#')).toBe(true);
  });

  it('dá nome acessível aos links de redes sociais', () => {
    const social = [...doc.querySelectorAll('[data-social]')];
    expect(social.length).toBeGreaterThan(0);
    expect(social.every((a) => a.getAttribute('aria-label'))).toBe(true);
  });
});

describe('setCurrentYear', () => {
  it('escreve o ano atual no rodapé', () => {
    document.body.innerHTML = '<span data-current-year>2022</span>';
    setCurrentYear(document, new Date('2031-05-10T12:00:00'));
    expect(document.querySelector('[data-current-year]').textContent).toBe('2031');
  });
});
