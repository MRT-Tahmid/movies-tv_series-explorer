
const cache = new Map()

export async function fetchJSON(url) {
  if (cache.has(url)) {
    return cache.get(url)
  }

  const request = (async () => {
    const response = await fetch(url)

    if (!response.ok) {
      const error = new Error(
        `Request failed with status ${response.status}`
      )

      error.status = response.status
      throw error
    }

    return response.json()
  })()

  cache.set(url, request)

  request.catch(() => {
    cache.delete(url)
  })

  return request
}
