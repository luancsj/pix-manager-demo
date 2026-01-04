export function getToken() {
  try { return localStorage.getItem('auth:token') } catch (e) { return null }
}

export function setToken(token) {
  try { localStorage.setItem('auth:token', token) } catch (e) {}
}

export function clearToken() {
  try { localStorage.removeItem('auth:token') } catch (e) {}
}

export function decodeToken(token) {
  try {
    const json = atob(token)
    return JSON.parse(json)
  } catch (e) { return null }
}
