/** Número da equipe no formato internacional, só dígitos */
export const WHATSAPP_NUMBER = '5585997146721';

const MIN_NAME = 3;
const MIN_MESSAGE = 10;

/** Valida os campos do formulário e devolve as mensagens de erro por campo */
export function validateContact({ name = '', message = '' }) {
  const errors = {};
  if (name.trim().length < MIN_NAME) {
    errors.name = `Informe seu nome (mínimo de ${MIN_NAME} letras).`;
  }
  if (message.trim().length < MIN_MESSAGE) {
    errors.message = `Escreva sua mensagem (mínimo de ${MIN_MESSAGE} caracteres).`;
  }
  return errors;
}

/** Monta o texto que vai pré-preenchido no WhatsApp */
export function buildMessage({ name, subject, message }) {
  const lines = [`Olá, ASKAE! Meu nome é ${name.trim()}.`];
  if (subject) lines.push(`Assunto: ${subject}`);
  lines.push('', message.trim());
  return lines.join('\n');
}

/** Link do WhatsApp com a mensagem já escrita */
export function buildWhatsAppUrl(data, number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(buildMessage(data))}`;
}

/**
 * Liga o formulário da página de contato: valida, mostra os erros ao lado
 * de cada campo e abre o WhatsApp com a mensagem pronta.
 */
export function initContactForm(doc = document, openUrl = (url) => window.open(url, '_blank', 'noopener')) {
  const form = doc.querySelector('#contact-form');
  if (!form) return null;

  const showErrors = (errors) => {
    for (const field of ['name', 'message']) {
      const input = form.elements.namedItem(field);
      const slot = doc.querySelector(`#${field}-error`);
      const text = errors[field] ?? '';
      if (slot) slot.textContent = text;
      if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = {
      name: form.elements.namedItem('name')?.value ?? '',
      subject: form.elements.namedItem('subject')?.value ?? '',
      message: form.elements.namedItem('message')?.value ?? '',
    };
    const errors = validateContact(data);
    showErrors(errors);

    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid)?.focus();
      return;
    }
    openUrl(buildWhatsAppUrl(data));
  });

  return form;
}
