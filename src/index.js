import { useState, useEffect } from 'react'

export function useTokenGuard({ toolId, workerUrl, wesselboxUrl }) {
  const [state, setState] = useState({ valid: false, checking: true })

  useEffect(() => {
    if (import.meta.env?.DEV) {
      setState({ valid: true, checking: false })
      return
    }

    async function check() {
      const params = new URLSearchParams(window.location.search)
      const token = params.get('token')
      const tid = params.get('toolId')

      if (!token || tid !== toolId) {
        setState({ valid: false, checking: false })
        if (wesselboxUrl) window.location.href = wesselboxUrl
        return
      }

      try {
        const res = await fetch(
          `${workerUrl}/validate-token?toolId=${tid}&token=${token}`
        )
        const data = await res.json()
        if (data.valid) {
          setState({ valid: true, checking: false })
        } else {
          setState({ valid: false, checking: false })
          if (wesselboxUrl) window.location.href = wesselboxUrl
        }
      } catch {
        setState({ valid: false, checking: false })
      }
    }

    check()
  }, [])

  return state
}

export function createTokenGuard({ toolId, workerUrl, wesselboxUrl }) {
  return async function checkToken() {
    if (import.meta.env?.DEV) return true

    const params = new URLSearchParams(window.location.search)
    const token = params.get('token')
    const tid = params.get('toolId')

    if (!token || tid !== toolId) {
      if (wesselboxUrl) window.location.href = wesselboxUrl
      return false
    }

    try {
      const res = await fetch(
        `${workerUrl}/validate-token?toolId=${tid}&token=${token}`
      )
      const data = await res.json()
      if (!data.valid && wesselboxUrl) window.location.href = wesselboxUrl
      return data.valid
    } catch {
      return false
    }
  }
}
