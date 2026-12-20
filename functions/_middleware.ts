export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  let shouldRedirect = false;

  if (url.hostname === "fomedemotivacao.com.br") {
    url.hostname = "www.fomedemotivacao.com.br";
    shouldRedirect = true;
  }

  if (url.pathname.length > 1 && url.pathname.endsWith("/") && url.pathname.startsWith("/blog")) {
    url.pathname = url.pathname.replace(/\/+$/, "");
    shouldRedirect = true;
  }

  if (shouldRedirect) {
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
};
