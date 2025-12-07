// Global application state management
export const useAppState = () => {
  // Loading state
  const isLoading = ref(false)
  const loadingMessage = ref('')

  // Error state
  const error = ref<string | null>(null)
  const hasError = computed(() => !!error.value)

  // Success state
  const successMessage = ref<string | null>(null)
  const hasSuccess = computed(() => !!successMessage.value)

  // Modal state
  const isModalOpen = ref(false)
  const modalComponent = ref<string | null>(null)
  const modalProps = ref<Record<string, any>>({})

  // Sidebar state (for admin panels)
  const isSidebarOpen = ref(true)
  const sidebarCollapsed = ref(false)

  // Theme state
  const isDarkMode = ref(false)
  const theme = computed(() => isDarkMode.value ? 'dark' : 'light')

  // Language state
  const currentLanguage = ref('ar')
  const isRTL = computed(() => currentLanguage.value === 'ar')

  // Methods
  const setLoading = (loading: boolean, message = '') => {
    isLoading.value = loading
    loadingMessage.value = message
  }

  const setError = (errorMessage: string | null) => {
    error.value = errorMessage
    if (errorMessage) {
      // Auto clear error after 5 seconds
      setTimeout(() => {
        error.value = null
      }, 5000)
    }
  }

  const setSuccess = (message: string | null) => {
    successMessage.value = message
    if (message) {
      // Auto clear success message after 3 seconds
      setTimeout(() => {
        successMessage.value = null
      }, 3000)
    }
  }

  const clearMessages = () => {
    error.value = null
    successMessage.value = null
  }

  const openModal = (component: string, props: Record<string, any> = {}) => {
    modalComponent.value = component
    modalProps.value = props
    isModalOpen.value = true
  }

  const closeModal = () => {
    isModalOpen.value = false
    modalComponent.value = null
    modalProps.value = {}
  }

  const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value
  }

  const collapseSidebar = (collapsed: boolean) => {
    sidebarCollapsed.value = collapsed
  }

  const toggleTheme = () => {
    isDarkMode.value = !isDarkMode.value
    // Save to localStorage
    if (process.client) {
      localStorage.setItem('theme', theme.value)
    }
  }

  const setLanguage = (lang: 'ar' | 'en') => {
    currentLanguage.value = lang
    // Save to localStorage
    if (process.client) {
      localStorage.setItem('language', lang)
    }
  }

  // Initialize from localStorage
  const initializeState = () => {
    if (process.client) {
      const savedTheme = localStorage.getItem('theme')
      if (savedTheme) {
        isDarkMode.value = savedTheme === 'dark'
      }

      const savedLanguage = localStorage.getItem('language')
      if (savedLanguage) {
        currentLanguage.value = savedLanguage
      }

      const savedSidebarState = localStorage.getItem('sidebarCollapsed')
      if (savedSidebarState) {
        sidebarCollapsed.value = JSON.parse(savedSidebarState)
      }
    }
  }

  // Watch for changes and save to localStorage
  watch(sidebarCollapsed, (newValue) => {
    if (process.client) {
      localStorage.setItem('sidebarCollapsed', JSON.stringify(newValue))
    }
  })

  // Initialize on first use
  initializeState()

  return {
    // State
    isLoading: readonly(isLoading),
    loadingMessage: readonly(loadingMessage),
    error: readonly(error),
    hasError,
    successMessage: readonly(successMessage),
    hasSuccess,
    isModalOpen: readonly(isModalOpen),
    modalComponent: readonly(modalComponent),
    modalProps: readonly(modalProps),
    isSidebarOpen: readonly(isSidebarOpen),
    sidebarCollapsed: readonly(sidebarCollapsed),
    isDarkMode: readonly(isDarkMode),
    theme,
    currentLanguage: readonly(currentLanguage),
    isRTL,

    // Methods
    setLoading,
    setError,
    setSuccess,
    clearMessages,
    openModal,
    closeModal,
    toggleSidebar,
    collapseSidebar,
    toggleTheme,
    setLanguage,
    initializeState
  }
}
