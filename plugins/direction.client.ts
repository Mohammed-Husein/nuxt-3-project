export default defineNuxtPlugin(() => {
  if (process.client) {
    const savedLocale = localStorage.getItem('locale') || 'ar';
    const dir = savedLocale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', savedLocale);
  }
});
