import Link from "next/link";
import { urlDeFuente } from "@/lib/datos/fuentes";
import { ExternalLink } from "lucide-react";
import type { AnchorHTMLAttributes } from "react";
import estilos from "./componentes.module.css";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> & { href: string };

export function Enlace({ href, className = "", children, ...props }: Props) {
  const externo = /^https?:\/\//i.test(href);
  return (
    <Link {...props} href={urlDeFuente(href)} className={`${estilos.enlace} ${className}`} target={externo ? "_blank" : undefined} rel={externo ? "noopener noreferrer" : undefined}>
      <span className={estilos.textoEnlace}>{children}</span>
      {externo && <><ExternalLink className={estilos.icono} aria-hidden="true" /><span className={estilos.soloLectores}> (se abre en otra pestaña)</span></>}
    </Link>
  );
}
