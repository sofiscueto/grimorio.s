import {
  Apple, BedDouble, Bird, Crown, Dices, Feather, Flower2, Ghost, Grape, Hammer, Heart, HeartHandshake, Hourglass,
  Moon, MoonStar, Rainbow, Scale, Skull, Sprout, Sun, Swords, Target, Trophy, WandSparkles, Wheat, Wind,
  WavesHorizontal, Zap, type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/semideuses";

const ICONS: Record<IconName, LucideIcon> = {
  Apple, BedDouble, Bird, Crown, Dices, Feather, Flower2, Ghost, Grape, Hammer, Heart, HeartHandshake, Hourglass,
  Moon, MoonStar, Rainbow, Scale, Skull, Sprout, Sun, Swords, Target, Trophy, WandSparkles, Wheat, Wind,
  WavesHorizontal, Zap,
};

export default function GodIcon({ name, className, strokeWidth = 1.8 }: { name: IconName; className?: string; strokeWidth?: number }) {
  const Icon = ICONS[name];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />;
}
