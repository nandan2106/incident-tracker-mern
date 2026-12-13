export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // An expired session sends the user back to the login screen
    if (res.status === 401 && token) {
      localStorage.removeItem('token');
      window.location.reload();
    }
    throw new Error(data.message || 'Cannot reach the server');
  }
  return data;
}
