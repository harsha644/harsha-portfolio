import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// Types each word, pauses, deletes it, then moves to the next one.
export default function useTyping(words, { typeMs = 80, deleteMs = 40, holdMs = 1600 } = {}) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return undefined
    const word = words[index % words.length]
    let delay = deleting ? deleteMs : typeMs

    if (!deleting && text === word) delay = holdMs
    if (deleting && text === '') delay = 350

    const id = setTimeout(() => {
      if (!deleting && text === word) return setDeleting(true)
      if (deleting && text === '') {
        setDeleting(false)
        return setIndex((i) => (i + 1) % words.length)
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(id)
  }, [text, deleting, index, words, reduce, typeMs, deleteMs, holdMs])

  return reduce ? words.join(' | ') : text
}
