import { useEffect, useRef, useState } from 'react'

export default function TxtRotate({ words, period = 2000 }) {
  const [text, setText] = useState('')
  const ref = useRef({ loopNum: 0, isDeleting: false, txt: '' })

  useEffect(() => {
    let cancelled = false
    let timeoutId

    const tick = () => {
      if (cancelled) return
      const self = ref.current
      const i = self.loopNum % words.length
      const fullTxt = words[i]
      let newTxt
      if (self.isDeleting) {
        newTxt = fullTxt.substring(0, self.txt.length - 1)
      } else {
        newTxt = fullTxt.substring(0, self.txt.length + 1)
      }
      self.txt = newTxt
      setText(newTxt)

      let delta = 300 - Math.random() * 100
      if (self.isDeleting) delta /= 2

      if (!self.isDeleting && newTxt === fullTxt) {
        delta = period
        self.isDeleting = true
      } else if (self.isDeleting && newTxt === '') {
        self.isDeleting = false
        self.loopNum += 1
        self.txt = ''
        delta = 500
      }

      timeoutId = window.setTimeout(tick, delta)
    }

    tick()
    return () => {
      cancelled = true
      window.clearTimeout(timeoutId)
    }
  }, [words, period])

  return <span className="wrap">{text}</span>
}
