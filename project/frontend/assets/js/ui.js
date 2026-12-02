const $ = selector => document.querySelector(selector);

export function showError(message = '') {
  const error = $('#api-error');
  error.textContent = message;
  error.hidden = !message;
}

export function showLoading() {
  $('#loading').hidden = false;
  $('#collection').setAttribute('aria-busy', 'true');
}

export function hideLoading() {
  $('#loading').hidden = true;
  $('#collection').setAttribute('aria-busy', 'false');
}

export function renderBooks(
  books,
  { onEdit, onDelete, searching = false, busy = false } = {}
) {
  const list = $('#book-list');
  list.replaceChildren();
  $('#book-count').textContent = `${books.length} 冊`;

  const emptyMessage = searching
    ? '検索に一致する本がありません。'
    : '本がありません。「本を追加」から登録してください。';
  $('#empty').textContent = emptyMessage;
  $('#empty').hidden = books.length !== 0;

  for (const book of books) {
    const card = document.createElement('li');
    card.className = 'rounded-xl border border-stone-200 bg-white p-6 flex flex-col';

    const details = [
      ['p', book.genre],
      ['h3', book.title],
      ['p', book.author],
      ['p', `${book.year}年`]
    ];

    for (const [tag, value] of details) {
      const element = document.createElement(tag);
      element.textContent = value;
      element.className = 'mt-2 break-words';
      card.append(element);
    }

    for (const [label, action] of [['編集', onEdit], ['削除', onDelete]]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.className = 'mt-4 underline self-start';
      button.setAttribute('aria-label', `${book.title}を${label}`);
      button.disabled = busy;
      button.addEventListener('click', () => action(book));
      card.append(button);
    }

    list.append(card);
  }
}
