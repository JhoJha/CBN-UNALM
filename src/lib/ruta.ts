/**
 * Antepone la carpeta base del sitio a una ruta de /public.
 * En Cloudflare la base es «/»; en el portal de la UNALM será la subcarpeta
 * que indique la OTIC (p. ej. «/FEP/cbn/»), definida con BASE_PATH al compilar.
 * Deja intactos los enlaces externos, anclas, correos y datos en línea.
 */
export const ruta = <T extends string | null | undefined>(p: T): T => {
  if (!p || /^(?:[a-z]+:|#|\/\/)/i.test(p)) return p;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return (base + (p.startsWith('/') ? p : '/' + p)) as T;
};
