import { useRef } from 'react'

export function useScrollLock() {
  const scrollY = useRef(0)

  const lock = () => {
    scrollY.current = window.scrollY
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY.current}px`
    document.body.style.width = '100%'
  }

  const unlock = () => {
    document.body.style.overflow = ''
    document.body.style.position = ''
    document.body.style.top = ''
    document.body.style.width = ''
    window.scrollTo(0, scrollY.current)
  }

  return { lock, unlock }
}
