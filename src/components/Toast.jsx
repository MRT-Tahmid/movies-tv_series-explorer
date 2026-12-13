import { useEffect, useState } from 'react'

// Small warning message that slides up from the bottom of the screen.
// showId: 0 means "never shown". Each new number shows the message again.
function Toast({ message, showId }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (showId === 0) return

    setVisible(true)

    // Hide after 4.5 seconds, the same as the original app
    const timer = setTimeout(() => setVisible(false), 4500)

    // Restart the timer if another warning arrives first
    return () => clearTimeout(timer)
  }, [showId])

  return (
    <div
      className={`toast ${visible ? 'visible' : ''}`}
      role="status"
      aria-live="polite"
    >
      {showId > 0 && message}
    </div>
  )
}

export default Toast