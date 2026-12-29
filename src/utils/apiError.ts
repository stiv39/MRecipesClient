import axios from 'axios'

export function getErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error) || !error.response) {
    return 'Server je nedostupný. Skús to neskôr.'
  }

  const { status, data } = error.response

  switch (status) {
    case 400:
      // The API sends either a plain message or a validation object
      return typeof data === 'string' && data.length > 0 ? data : 'Skontroluj vyplnené údaje.'
    case 401:
    case 403:
      return 'Prihlásenie vypršalo. Prihlás sa znova.'
    case 404:
      return 'Recept už neexistuje.'
    case 429:
      return 'Príliš veľa pokusov. Skús to o pár minút.'
    default:
      return 'Nastala neočakávaná chyba. Skús to neskôr.'
  }
}
