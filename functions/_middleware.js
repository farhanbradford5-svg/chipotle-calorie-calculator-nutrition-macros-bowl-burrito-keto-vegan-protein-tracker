/** Sends www.chipotlemacros.com to the main address, so there is only one copy of each page. */
const HOST = 'chipotlemacros.com';

export const onRequest = ({ request, next }) => {
  const url = new URL(request.url);
  const host = (request.headers.get('host') ?? url.host).split(':')[0].toLowerCase();
  if (host !== `www.${HOST}`) return next();
  return Response.redirect(`https://${HOST}${url.pathname}${url.search}`, 301);
};
