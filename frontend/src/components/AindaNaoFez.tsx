import { motion } from "framer-motion";
import type { Person } from "@/types";

/** Amigo que ainda não fez o teste: cada um faz o seu, então aqui só dá para esperar. */
export default function AindaNaoFez({ person, oQue = "esse teste" }: { person: Person; oQue?: string }) {
  return (
    <motion.div
      key={`amigo-${person.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-2xl rounded-[28px] bg-glass px-6 py-10 text-center ring-1 ring-glass-line backdrop-blur-xl sm:px-14"
    >
      <h2 className="font-serif text-3xl text-ink">{person.name} ainda não fez {oQue}</h2>
      <p className="mx-auto mt-3 max-w-md text-mute">Cada um faz o seu. Quando {person.name} fizer, o resultado aparece aqui para você.</p>
    </motion.div>
  );
}
