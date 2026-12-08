'use strict';

const PHONE = '5585992427508';

function buildMessage(values) {
  const clean = (key) => String(values[key] || '').trim();
  return [
    'Olá, Jeronimo! Vim pela página da JM Consertos e gostaria de solicitar uma avaliação.',
    '',
    ...(clean('nome') ? ['Nome: ' + clean('nome')] : []),
    'Aparelho: ' + clean('aparelho'),
    'Marca: ' + clean('marca'),
    ...(clean('modelo') ? ['Modelo: ' + clean('modelo')] : []),
    'Bairro e cidade: ' + clean('bairro'),
    'Defeito: ' + clean('defeito'),
    '',
    'Você atende esse aparelho? Como podemos seguir com a avaliação?'
  ].join('\n');
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('#quote-form');
  const panel = document.querySelector('#message-panel');
  const error = document.querySelector('#form-error');
  for (const link of document.querySelectorAll('[data-appliance]')) {
    link.addEventListener('click', () => {
      form.hidden = false;
      panel.hidden = true;
      form.elements.aparelho.value = link.dataset.appliance;
    });
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    error.textContent = '';
    for (const key of ['marca', 'bairro', 'defeito']) {
      const input = form.elements[key];
      input.value = input.value.trim();
      input.setCustomValidity(input.value ? '' : 'Preencha este campo para preparar a mensagem.');
      input.addEventListener('input', () => input.setCustomValidity(''), { once: true });
    }
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form));
    const message = buildMessage(values);
    document.querySelector('#message-preview').textContent = message;
    document.querySelector('#whatsapp-send').href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message);
    form.hidden = true;
    panel.hidden = false;
    document.querySelector('#whatsapp-send').focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  });
  document.querySelector('#edit-message').addEventListener('click', () => {
    panel.hidden = true;
    form.hidden = false;
    form.elements.aparelho.focus({ preventScroll: true });
  });
}

if (typeof module !== 'undefined') module.exports = { buildMessage, PHONE };
