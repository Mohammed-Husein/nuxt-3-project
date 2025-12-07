export const useToast = () => {
  if (process.client) {
    const { $toast } = useNuxtApp()
    return $toast
  }
  
  return {
    success: () => {},
    error: () => {},
    info: () => {},
    warning: () => {},
  }
}
