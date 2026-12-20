import { useEffect, useRef } from 'react'

export default function GoogleSignInButton({ onCredential, onError }) {
  const container = useRef(null)
  const credentialHandler = useRef(onCredential)
  const errorHandler = useRef(onError)
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
  credentialHandler.current = onCredential
  errorHandler.current = onError

  useEffect(() => {
    if (!clientId || !container.current) return
    let attempts = 0
    let renderedWidth = 0
    let resizeObserver
    const renderGoogleButton = () => {
      const google = window.google?.accounts?.id
      const width = Math.min(Math.floor(container.current?.getBoundingClientRect().width || 320), 400)
      if (!google || !container.current || width < 1 || width === renderedWidth) return
      renderedWidth = width
      container.current.replaceChildren()
      google.renderButton(container.current, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'pill',
        logo_alignment: 'center',
        width,
      })
    }
    const timer = window.setInterval(() => {
      const google = window.google?.accounts?.id
      if (google) {
        window.clearInterval(timer)
        google.initialize({
          client_id: clientId,
          callback: response => response.credential
            ? credentialHandler.current(response.credential)
            : errorHandler.current('Google did not return a sign-in credential.'),
        })
        renderGoogleButton()
        resizeObserver = new ResizeObserver(renderGoogleButton)
        resizeObserver.observe(container.current)
      } else if (++attempts >= 40) {
        window.clearInterval(timer)
        errorHandler.current('Google sign-in could not load. Check your connection and try again.')
      }
    }, 100)
    return () => {
      window.clearInterval(timer)
      resizeObserver?.disconnect()
    }
  }, [clientId])

  if (!clientId) return <button type="button" className="google-btn google-btn-unavailable" disabled title="Google sign-in is not configured yet.">
    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="" />
    Google sign-in unavailable
  </button>
  return <div ref={container} className="google-signin-container" />
}
