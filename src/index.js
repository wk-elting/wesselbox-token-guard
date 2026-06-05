export function createTokenGuard({ toolId, workerUrl, wesselboxUrl }) {
  return async function checkToken() {
    if (typeof import.meta !== 'undefined' && import.meta.env?.DEV) {
      return true
    }
    const params = new URLSearchParams(window.location.search)
    const token = params.get('token')
    const tid = params.get('toolId')
    if (!token || tid !== toolId) {
      window.location.href = wesselboxUrl
      return false
    }
    const res = await fetch(
      `${workerUrl}/validate-token?toolId=${tid}&token=${token}`
    )
    const data = await res.json()
    if (data.valid) return true
    window.location.href = wesselboxUrl
    return false
  }
}

export function useTokenGuard({ toolId, workerUrl, wesselboxUrl }) {
  const [valid, setValid] = React.useState(null)
  React.useEffect(() => {
    if (typeof import.meta !== 'undefined' && import.meta.env?.DEV) {
      setValid(true)
      return
    }
    async function check() {
      const params = new URLSearchParams(window.location.search)
      const token = params.get('token')
      const tid = params.get('toolId')
      if (!token || tid !== toolId) {
        window.location.href = wesselboxUrl
        return
      }
      const res = await fetch(
        `${workerUrl}/validate-token?toolId=${tid}&token=${token}`
      )
      const data = await res.json()
      if (data.valid) {
        setValid(true)
      } else {
        window.location.href = wesselboxUrl
      }
    }
    check()
  }, [])
  return valid
}
