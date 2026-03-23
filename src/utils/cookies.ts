const CITY_COOKIE_NAME = 'cityId'
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365

export const getCityIdCookie = (): number | null => {
  const pairs = document.cookie.split(';')

  for (const pair of pairs) {
    const [name, rawValue] = pair.trim().split('=')
    if (name !== CITY_COOKIE_NAME) {
      continue
    }

    const parsed = Number(rawValue)
    if (Number.isNaN(parsed) || parsed < 1)  {
      return null
    }

    return parsed
  }

  return null
}

export const setCityIdCookie = (id: number): void => {
  document.cookie = `${CITY_COOKIE_NAME}=${id}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; samesite=lax`
}

export const removeCityIdCookie = (): void => {
  document.cookie = `${CITY_COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
};