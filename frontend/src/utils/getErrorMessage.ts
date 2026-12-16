import axios from 'axios'

export const getErrorMessage = (
  err: unknown,
  fallback = 'Something went wrong. Please try again.'
): string => {
  if (axios.isAxiosError(err)) {
    const message = err.response?.data?.message

    if (Array.isArray(message)) {
      return message.join('. ')
    }

    if (typeof message === 'string' && message.trim()) {
      return message
    }
  }

  if (err instanceof Error && err.message.trim()) {
    return err.message
  }

  return fallback
}
