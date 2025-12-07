const HOST_DOMAIN = false
  ? // import.meta.env.DEV
    "http://localhost:3000"
  : "https://fakestoreapi.com/";

const API_URL = `${HOST_DOMAIN}`;

const HOST_DOMAIN_MOBILE = false
  ? // import.meta.env.DEV
    "http://localhost:5291"
  : "https://fakestoreapi.com/";

const API_URL_MOBILE = `${HOST_DOMAIN}/api/Mobile/`;

const CLOUDFLARE_TURNSTILE_SITE_KEY = '0x4AAAAAABkLw_F8OEdpn4mM';


export default { API_URL, HOST_DOMAIN , HOST_DOMAIN_MOBILE , API_URL_MOBILE , CLOUDFLARE_TURNSTILE_SITE_KEY};
