import { ref, onMounted, onUnmounted } from 'vue'

interface CountUpOptions {
  startValue?: number
  duration?: number
  suffix?: string
  prefix?: string
}

export function useCountUp(
  endValue: number,
  options: CountUpOptions = {}
) {
  const { startValue = 0, duration = 2000, suffix = '', prefix = '' } = options
  const currentValue = ref(startValue)
  const displayValue = ref(formatNumber(startValue) + suffix)
  let animationFrame: number | null = null
  let startTime: number | null = null

  function formatNumber(num: number): string {
    if (num >= 10000) {
      return Math.floor(num / 10000) + '万+'
    }
    if (num >= 100) {
      return Math.floor(num).toLocaleString()
    }
    if (num < 10 && num % 1 !== 0) {
      return num.toFixed(1)
    }
    return Math.floor(num).toString()
  }

  function easeOutQuart(t: number): number {
    return 1 - Math.pow(1 - t, 4)
  }

  function animate(timestamp: number) {
    if (!startTime) startTime = timestamp
    const elapsed = timestamp - startTime
    const progress = Math.min(elapsed / duration, 1)
    const easedProgress = easeOutQuart(progress)

    currentValue.value = startValue + (endValue - startValue) * easedProgress
    displayValue.value = prefix + formatNumber(currentValue.value) + suffix

    if (progress < 1) {
      animationFrame = requestAnimationFrame(animate)
    }
  }

  function start() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame)
    }
    startTime = null
    animationFrame = requestAnimationFrame(animate)
  }

  function stop() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame)
      animationFrame = null
    }
  }

  onUnmounted(() => {
    stop()
  })

  return {
    currentValue,
    displayValue,
    start,
    stop,
  }
}

export function useIntersectionObserver(
  callback: () => void,
  options: IntersectionObserverInit = { threshold: 0.3 }
) {
  const elementRef = ref<HTMLElement | null>(null)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (elementRef.value) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            callback()
            observer?.disconnect()
          }
        })
      }, options)
      observer.observe(elementRef.value)
    }
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return elementRef
}
