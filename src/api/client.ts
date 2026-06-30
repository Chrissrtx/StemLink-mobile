import axios from 'axios'
import * as SecureStore from 'expo-secure-store'

const RETRYABLE_STATUS = new Set([408, 429, 500, 502, 503, 504])
const RETRY_BACKOFF_MS = 400

type RetryConfig = {
  _retryCount?: number
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const client = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'https://stem-link-api.vercel.app/api', // Fallback URL o variable EXPO_PUBLIC
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Interceptor de petición asíncrono para leer el token de SecureStore
client.interceptors.request.use(
  async (config) => {
    try {
      const token = await SecureStore.getItemAsync('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    } catch (e) {
      console.warn('No se pudo recuperar el token de SecureStore', e)
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Interceptor de respuesta con lógica de auto-reintento (Retry with Exponential Backoff) y limpieza de sesión
client.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (!axios.isAxiosError(error) || axios.isCancel(error)) {
      return Promise.reject(error)
    }

    const config = error.config as (typeof error.config & RetryConfig) | undefined
    const method = config?.method?.toLowerCase()
    const isNetworkError = !error.response && !config?.signal?.aborted
    const isRetryableMethod = method === 'get'
    const hasRetriesLeft = (config?._retryCount ?? 0) < 2 // Permite hasta 2 reintentos

    // Reintento en fallas de red
    if (config && isNetworkError && isRetryableMethod && hasRetriesLeft) {
      config._retryCount = (config._retryCount ?? 0) + 1
      await wait(RETRY_BACKOFF_MS * 2 ** (config._retryCount - 1))
      return client(config)
    }

    // Redirección o limpieza en 401 Unauthorized
    if (error.response?.status === 401) {
      try {
        await SecureStore.deleteItemAsync('token')
        await SecureStore.deleteItemAsync('user')
      } catch (e) {
        console.warn('Error al borrar sesión', e)
      }
      // Nota: Aquí se puede emitir un evento global o hacer que el AuthContext reaccione
    }

    // Reintento en códigos de error HTTP reintentables
    if (
      config &&
      error.response?.status &&
      RETRYABLE_STATUS.has(error.response.status) &&
      isRetryableMethod &&
      hasRetriesLeft
    ) {
      config._retryCount = (config._retryCount ?? 0) + 1
      await wait(RETRY_BACKOFF_MS * 2 ** (config._retryCount - 1))
      return client(config)
    }

    return Promise.reject(error)
  }
)

export default client
