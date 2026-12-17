import {defineConfig} from 'astro/config'
export default defineConfig({
 site:'https://btcpayserver.org',
 output:'static',markdown:{syntaxHighlight:false},
 i18n:{defaultLocale:'en',locales:['en']},
 security:{csp:{directives:[
 "default-src 'none'", "base-uri 'none'","form-action 'none'", "object-src 'none'",
 "img-src 'self'", "font-src 'self'", "connect-src 'self'", "frame-src https://www.youtube-nocookie.com", "require-trusted-types-for 'script'"
 ]}}
})
