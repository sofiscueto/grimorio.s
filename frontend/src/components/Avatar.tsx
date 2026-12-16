import Image from "next/image";

/**
 * Foto de perfil redonda. Sem foto, mostra a inicial do nome. Serve para fotos enviadas (Cloudinary, já em
 * 400x400) e para imagens do próprio site escolhidas na galeria (os medalhões têm fundo transparente: por isso o
 * círculo tem cor de fundo).
 */
export default function Avatar({ url, nome, px = 40, className = "" }: { url: string | null | undefined; nome: string; px?: number; className?: string }) {
  const inicial = nome.trim().charAt(0).toUpperCase() || "?";
  return (
    <span
      aria-hidden
      className={`relative flex flex-none items-center justify-center overflow-hidden rounded-full bg-violet/15 font-serif text-violet ${className}`}
      style={{ width: px, height: px, fontSize: px * 0.45 }}
    >
      {url ? <Image src={url} alt="" fill sizes={`${px * 2}px`} className="object-cover" /> : inicial}
    </span>
  );
}
