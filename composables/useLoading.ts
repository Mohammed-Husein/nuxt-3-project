// composables/useLoading.ts

export const useLoading = () => {
  const isLoading = useState('loading', () => false)
  const loadingProgress = useState('loadingProgress', () => 0)
  let timer: number | null = null

  const startLoading = (minDuration = 300) => {
    isLoading.value = true
    loadingProgress.value = 0

    const step = () => {
      if (loadingProgress.value < 90) {
        loadingProgress.value += 2
        timer = window.setTimeout(step, 50)
      }
    }
    step()

    return new Promise<void>((resolve) => {
      setTimeout(() => resolve(), minDuration)
    })
  }

  const stopLoading = () => {
    if (timer) clearTimeout(timer)
    loadingProgress.value = 100
    setTimeout(() => {
      isLoading.value = false
      loadingProgress.value = 0
    }, 300)
  }

  return {
    isLoading,
    loadingProgress,
    startLoading,
    stopLoading,
  }
}
