(() => {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = name => `<span class="material-symbols-outlined" aria-hidden="true">${escape(name)}</span>`;
  const button = (text, { id = '', type = 'button', variant = 'secondary', symbol = '', attrs = '' } = {}) => `<button type="${type}" ${id ? `id="${id}"` : ''} class="btn ${variant}" ${attrs}>${symbol ? icon(symbol) : ''}${escape(text)}</button>`;
  const options = (items, value, placeholder = 'Pilih…') => `${placeholder === null ? '' : `<option value="">${escape(placeholder)}</option>`}${items.map(item => { const v = typeof item === 'string' ? item : item.value; const label = typeof item === 'string' ? item : item.label; return `<option value="${escape(v)}" ${v === value ? 'selected' : ''}>${escape(label)}</option>`; }).join('')}`;
  const field = (name, label, { value = '', type = 'text', required = false, hint = '', items = null, placeholder = '', readonly = false, disabled = false, wide = false, rows = 0, attrs = '' } = {}) => {
    const base = `id="f-${name}" name="${name}" aria-describedby="hint-${name} error-${name}" ${required ? 'aria-required="true"' : ''} ${readonly ? 'readonly' : ''} ${disabled ? 'disabled' : ''} ${attrs}`;
    const control = items ? `<select ${base}>${options(items, value, placeholder || 'Pilih…')}</select>` : rows ? `<textarea ${base} rows="${rows}" placeholder="${escape(placeholder)}">${escape(value)}</textarea>` : `<input ${base} type="${type}" value="${escape(value)}" placeholder="${escape(placeholder)}">`;
    return `<div class="field ${wide ? 'wide' : ''}"><label for="f-${name}">${escape(label)}${required ? '<span class="required"> *</span>' : readonly ? '<span class="field-tag">Otomatis</span>' : '<span class="optional">Opsional</span>'}</label>${control}<small id="hint-${name}" class="hint">${escape(hint)}</small><small id="error-${name}" class="field-error"></small></div>`;
  };
  const pill = status => `<span class="pill ${({ Baik: 'good', Selesai: 'good', Progres: 'warning', 'Rusak Ringan': 'warning', 'Rusak Sedang': 'moderate', 'Rusak Berat': 'bad' })[status] || ''}">${escape(status)}</span>`;
  const category = (record, details) => {
    const color = details.find(d => d.id === record.detailId)?.color || '#475569';
    return `<span class="category"><span class="category-dot" style="background:${/^#[0-9a-f]{6}$/i.test(color) ? color : '#475569'}"></span>${escape(record.detailName)}</span>`;
  };
  const state = (kind, title, message, action = '') => `<div class="state ${kind}" role="${kind === 'error' ? 'alert' : 'status'}">${icon(({ loading: 'progress_activity', empty: 'inbox', error: 'cloud_off' })[kind] || 'check_circle')}<h3>${escape(title)}</h3><p>${escape(message)}</p>${kind === 'loading' ? '<div class="progress" role="progressbar" aria-label="Memuat data"><span></span></div>' : ''}${action}</div>`;
  const card = (label, value, caption, symbol) => `<section class="stat-card"><div><p>${escape(label)}</p><strong>${escape(value)}</strong><small>${escape(caption)}</small></div><span class="stat-icon">${icon(symbol)}</span></section>`;
  const pagination = (page, total, size) => {
    const pages = Math.max(1, Math.ceil(total / size));
    return `<div class="pagination"><span>${total ? `${(page - 1) * size + 1}–${Math.min(page * size, total)}` : '0'} dari ${total} laporan</span><div>${button('Sebelumnya', { id: 'prev-page', attrs: page === 1 ? 'disabled' : '' })}<span>Hal. ${page} / ${pages}</span>${button('Berikutnya', { id: 'next-page', attrs: page === pages ? 'disabled' : '' })}</div></div>`;
  };
  let toastTimer;
  function toast(message) {
    const host = document.querySelector('#toasts');
    host.innerHTML = `<div class="toast">${icon('check_circle')}<span>${escape(message)}</span></div>`;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { host.innerHTML = ''; }, 6500);
  }
  // Native dialog supplies focus trapping/inert background; nested confirmation restores focus.
  function modal({ title, content, actions = '', wide = false, onClose = () => {} }) {
    const returnTo = document.activeElement;
    const dialog = document.createElement('dialog');
    const id = `dialog-title-${document.querySelectorAll('dialog').length}`;
    dialog.className = wide ? 'modal modal-wide' : 'modal'; dialog.setAttribute('aria-labelledby', id);
    dialog.innerHTML = `<header class="modal-header"><h2 id="${id}">${escape(title)}</h2><button class="icon-btn close-dialog" aria-label="Tutup ${escape(title)}">${icon('close')}</button></header><div class="modal-body">${content}</div>${actions ? `<footer class="modal-footer">${actions}</footer>` : ''}`;
    let closed = false;
    const close = () => { if (closed) return; closed = true; dialog.close(); dialog.remove(); onClose(); if (returnTo?.isConnected) returnTo.focus(); };
    dialog.querySelector('.close-dialog').addEventListener('click', close);
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    document.querySelector('#dialogs').append(dialog); dialog.showModal();
    return { element: dialog, close };
  }
  window.UI = { escape, icon, button, options, field, pill, category, state, card, pagination, toast, modal };
})();
