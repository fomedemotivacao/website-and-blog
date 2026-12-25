import { removedPostRedirects } from "../src/data/removedPosts";

export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);

  if (url.hostname === "fomedemotivacao.com.br") {
    url.hostname = "www.fomedemotivacao.com.br";
    return Response.redirect(url.toString(), 301);
  }

  if (url.pathname === "/og-image.jpg") {
    url.pathname = "/og/fome-de-motivacao";
    url.search = "";
    return Response.redirect(url.toString(), 302);
  }

  const blogMatch = url.pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (blogMatch) {
    const target = removedPostRedirects[blogMatch[1]];
    if (target) {
      url.pathname = `/blog/${target}/`;
      url.search = "";
      return Response.redirect(url.toString(), 301);
    }
  }

  return context.next();
};
