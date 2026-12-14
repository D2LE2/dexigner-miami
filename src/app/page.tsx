export default function Home() {
  return (
    <main className="flex min-h-screen flex-col justify-between px-6 py-8 md:px-16 md:py-12">
      <header className="flex items-center justify-between text-sm tracking-wide">
        <span className="font-semibold">DEXIGNER</span>
        <span className="text-ink/60">Miami, FL</span>
      </header>

      <section className="max-w-4xl">
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          Diseño que se siente <span className="text-coral">Miami</span>.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink/70">
          Estudio de diseño y desarrollo digital. Próximamente.
        </p>
      </section>

      <footer className="text-xs text-ink/50">© {new Date().getFullYear()} Dexigner Miami</footer>
    </main>
  );
}
