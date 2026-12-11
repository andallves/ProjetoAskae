import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  WHATSAPP_NUMBER,
  buildMessage,
  buildWhatsAppUrl,
  initContactForm,
  validateContact,
} from '../src/js/contact.js';

describe('validateContact', () => {
  it('aceita nome e mensagem preenchidos', () => {
    expect(validateContact({ name: 'Andre', message: 'Quero treinar na equipe' })).toEqual({});
  });

  it('recusa nome curto ou só com espaços', () => {
    expect(validateContact({ name: '  ab ', message: 'Mensagem longa o bastante' }).name).toBeDefined();
  });

  it('recusa mensagem curta', () => {
    expect(validateContact({ name: 'Andre', message: 'oi' }).message).toBeDefined();
  });
});

describe('buildWhatsAppUrl', () => {
  it('monta a mensagem com nome, assunto e texto', () => {
    const text = buildMessage({ name: ' Andre ', subject: 'Aula experimental', message: ' Posso ir na segunda? ' });
    expect(text).toBe('Olá, ASKAE! Meu nome é Andre.\nAssunto: Aula experimental\n\nPosso ir na segunda?');
  });

  it('usa o número da equipe e codifica o texto', () => {
    const url = buildWhatsAppUrl({ name: 'Ana', subject: '', message: 'Valores & horários?' });
    expect(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);
    expect(url).toContain(encodeURIComponent('Valores & horários?'));
    expect(url).not.toContain(' ');
  });
});

describe('initContactForm', () => {
  let openUrl;
  beforeEach(() => {
    document.body.innerHTML = `
      <form id="contact-form">
        <input id="name" name="name" />
        <p id="name-error"></p>
        <select id="subject" name="subject"><option value="Dúvida">Dúvida</option></select>
        <textarea id="message" name="message"></textarea>
        <p id="message-error"></p>
        <button type="submit">Enviar</button>
      </form>`;
    openUrl = vi.fn();
    initContactForm(document, openUrl);
  });

  const submit = () =>
    document.querySelector('#contact-form').dispatchEvent(new Event('submit', { cancelable: true }));

  it('mostra os erros e não abre o WhatsApp quando o formulário é inválido', () => {
    submit();
    expect(openUrl).not.toHaveBeenCalled();
    expect(document.querySelector('#name-error').textContent).not.toBe('');
    expect(document.querySelector('#name').getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(document.querySelector('#name'));
  });

  it('abre o WhatsApp com a mensagem quando está tudo certo', () => {
    document.querySelector('#name').value = 'Maria';
    document.querySelector('#message').value = 'Gostaria de agendar uma aula';
    submit();
    expect(openUrl).toHaveBeenCalledOnce();
    expect(openUrl.mock.calls[0][0]).toContain(encodeURIComponent('Meu nome é Maria'));
    expect(document.querySelector('#name-error').textContent).toBe('');
  });
});
