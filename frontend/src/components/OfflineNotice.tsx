/** Aviso quando o backend não responde (usado por todas as abas). */
export default function OfflineNotice() {
  return (
    <main className="sky flex min-h-svh flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="sym text-4xl text-violet">✦</p>
      <h1 className="font-serif text-3xl text-ink">As estrelas estão fora do ar</h1>
      <p className="max-w-md text-mute">
        Não consegui falar com o servidor dos mapas agora. Confira se o backend está rodando e recarregue a página.
      </p>
    </main>
  );
}
