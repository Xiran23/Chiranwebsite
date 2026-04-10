const STORAGE_KEY = 'chiran-portfolio-user-projects-v1'

export function loadUserProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveUserProjects(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}
