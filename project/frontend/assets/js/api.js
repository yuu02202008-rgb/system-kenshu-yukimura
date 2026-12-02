const BOOKS_URL = '/api/books';

async function request(method, data, id) {
  const url = id == null
    ? BOOKS_URL
    : `${BOOKS_URL}?id=${encodeURIComponent(id)}`;
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(15000)
  };

  if (data !== undefined) {
    options.body = JSON.stringify(data);
  }

  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('通信できません。接続を確認して、もう一度お試しください。');
  }

  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error('サーバーの応答を読み取れません。');
  }

  if (!response.ok) {
    const details = Object.values(body.details || {});
    throw new Error([body.error || `HTTP ${response.status}`, ...details].join(' '));
  }

  return body;
}

export async function getBooks() {
  return (await request('GET')).data;
}

export async function createBook(book) {
  return (await request('POST', book)).data;
}

export async function updateBook(book) {
  return (await request('PUT', book)).data;
}

export function deleteBook(id) {
  return request('DELETE', undefined, id);
}
