export const useSEO = (options: {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}) => {
  const config = useRuntimeConfig();
  const route = useRoute();

  const siteUrl = config.public.siteUrl || 'https://developertest.com';
  const fullUrl = options.url || `${siteUrl}${route.path}`;
  const defaultImage = `${siteUrl}/icons/app-icons/DEVELOPER TEST - Logo.png`;

  useHead({
    title: options.title,
    meta: [
      { name: 'description', content: options.description },
      { property: 'og:title', content: options.title },
      { property: 'og:description', content: options.description },
      { property: 'og:image', content: options.image || defaultImage },
      { property: 'og:url', content: fullUrl },
      { name: 'twitter:title', content: options.title },
      { name: 'twitter:description', content: options.description },
      { name: 'twitter:image', content: options.image || defaultImage },
    ],
    link: [
      { rel: 'canonical', href: fullUrl }
    ]
  });
};
