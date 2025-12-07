export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  
  const robots = `User-agent: *
Allow: /

Sitemap: ${config.public.siteUrl}/api/sitemap.xml`

  setHeader(event, 'content-type', 'text/plain')
  return robots
})
