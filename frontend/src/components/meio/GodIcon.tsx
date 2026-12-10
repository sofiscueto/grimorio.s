import Image from "next/image";
import {
  Apple, BedDouble, Bird, Crown, Dices, Feather, Flower2, Ghost, Grape, Hammer, Heart, HeartHandshake, Hourglass,
  Moon, MoonStar, Rainbow, Scale, Skull, Sprout, Sun, Swords, Target, Trophy, WandSparkles, Wheat, Wind,
  WavesHorizontal, Zap, type LucideIcon,
} from "lucide-react";
import type { GodKey, IconName } from "@/lib/semideuses";

const ICONS: Record<IconName, LucideIcon> = {
  Apple, BedDouble, Bird, Crown, Dices, Feather, Flower2, Ghost, Grape, Hammer, Heart, HeartHandshake, Hourglass,
  Moon, MoonStar, Rainbow, Scale, Skull, Sprout, Sun, Swords, Target, Trophy, WandSparkles, Wheat, Wind,
  WavesHorizontal, Zap,
};

export default function GodIcon({ name, className, strokeWidth = 1.8 }: { name: IconName; className?: string; strokeWidth?: number }) {
  const Icon = ICONS[name];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />;
}

/** Medalhões já salvos em /images/deuses/<key>.webp. Quando chegar uma imagem nova, basta acrescentar a chave aqui. */
// Arquivo de cada deus em /images/deuses. Ao trocar uma imagem, use um nome novo: o navegador guarda a antiga por horas.
const GOD_IMAGES: Partial<Record<GodKey, string>> = {
  demeter: "demeter",
  ...Object.fromEntries(
    (["zeus", "hera", "poseidon", "ares", "atena", "apolo", "artemis", "hefesto", "afrodite", "hermes", "dionisio", "hades", "iris", "hipnos",
      "nemesis", "nice", "hebe", "tique", "hecate", "eolo", "persefone", "melinoe", "macaria", "nix", "eros", "selene", "eris"] as GodKey[]).map((k) => [k, `${k}-v2`]),
  ),
};

export const godImage = (key: GodKey): string | null => (GOD_IMAGES[key] ? `/images/deuses/${GOD_IMAGES[key]}.webp` : null);

/** O medalhão do deus, redondo, no tamanho `px`. Só use quando `godImage(key)` existir. */
export function GodMedalhao({ godKey, px, className = "" }: { godKey: GodKey; px: number; className?: string }) {
  return (
    <span className={`relative block flex-none overflow-hidden rounded-full ${className}`} style={{ width: px, height: px }}>
      <Image src={godImage(godKey)!} alt="" fill sizes={`${px}px`} className="object-cover" />
    </span>
  );
}
