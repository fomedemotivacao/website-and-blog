export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);

  if (url.hostname === "fomedemotivacao.com.br") {
    url.hostname = "www.fomedemotivacao.com.br";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
};
