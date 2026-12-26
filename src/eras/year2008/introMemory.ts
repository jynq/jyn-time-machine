const STORAGE_KEY = 'jyn-2008-intro'

export function introWasSeen() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== null
  } catch {
    return false
  }
}

export function rememberIntro() {
  try {
    sessionStorage.setItem(STORAGE_KEY, 'seen')
  } catch {}
}
