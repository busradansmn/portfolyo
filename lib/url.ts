// Vercel yayın adresini kendisi verir. Kendi alan adın olunca NEXT_PUBLIC_SITE_URL ile değiştirebilirsin.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : 'http://localhost:3000');
