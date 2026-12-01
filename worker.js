// Sirve la app también en hetor.dev/tools/markdown/ : quita ese prefijo antes de buscar el archivo.
// En la URL *.workers.dev las peticiones pasan sin cambios.
const PREFIX = '/tools/markdown';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== PREFIX && !url.pathname.startsWith(`${PREFIX}/`)) return env.ASSETS.fetch(request);

    // Sin la diagonal final, las rutas relativas de la app apuntarían un nivel arriba.
    if (url.pathname === PREFIX) {
      url.pathname = `${PREFIX}/`;
      return Response.redirect(url.toString(), 301);
    }

    url.pathname = url.pathname.slice(PREFIX.length);
    const response = await env.ASSETS.fetch(new Request(url, request));

    // Las redirecciones de los assets (p. ej. /index.html -> /) deben conservar el prefijo.
    const location = response.headers.get('Location');
    if (!location || !location.startsWith('/') || location.startsWith('//')) return response;
    const headers = new Headers(response.headers);
    headers.set('Location', PREFIX + location);
    return new Response(response.body, { status: response.status, headers });
  },
};
