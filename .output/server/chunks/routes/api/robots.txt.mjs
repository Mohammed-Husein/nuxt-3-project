import { c as defineEventHandler, u as useRuntimeConfig, e as setHeader } from '../../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const robots_txt = defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const robots = `User-agent: *
Allow: /

Sitemap: ${config.public.siteUrl}/api/sitemap.xml`;
  setHeader(event, "content-type", "text/plain");
  return robots;
});

export { robots_txt as default };
//# sourceMappingURL=robots.txt.mjs.map
