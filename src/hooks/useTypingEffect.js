import { useState, useEffect } from 'react'

export function useTypingEffect(phrases, speed = 90, deleteSpeed = 60, pause = 1800) {
  const [text, setText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex]
    let timeout

    if (!isDeleting) {
      timeout = setTimeout(() => {
        setText(currentPhrase.slice(0, charIndex + 1))
        setCharIndex((c) => c + 1)
        if (charIndex + 1 === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), pause)
        }
      }, speed)
    } else {
      timeout = setTimeout(() => {
        setText(currentPhrase.slice(0, charIndex - 1))
        setCharIndex((c) => c - 1)
        if (charIndex - 1 === 0) {
          setIsDeleting(false)
          setPhraseIndex((p) => (p + 1) % phrases.length)
        }
      }, deleteSpeed)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, phraseIndex, phrases, speed, deleteSpeed, pause])

  return text
}
