export async function httpNode(config, inputData) {
  const { url, method = 'GET', headers = {}, body } = config;

  const resolvedUrl = resolveTemplate(url, inputData);
  const resolvedBody = body
    ? resolveTemplate(typeof body === 'string' ? body : JSON.stringify(body), inputData)
    : undefined;

  const fetchOptions = {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
  };

  if (method !== 'GET' && resolvedBody) {
    fetchOptions.body = resolvedBody;
  }

  const response = await fetch(resolvedUrl, fetchOptions);
  const data = await response.json().catch(() => response.text());

  return {
    status: response.status,
    statusText: response.statusText,
    data,
  };
}

function resolveTemplate(str, data) {
  if (!str) return str;
  return str.replace(/\{\{(\w+(?:\.\w+)*)\}\}/g, (_, path) => {
    return path.split('.').reduce((obj, key) => obj?.[key], data) ?? '';
  });
}
