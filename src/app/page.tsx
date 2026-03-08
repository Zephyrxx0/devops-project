import Logo from "@/components/Logo";
import AuthForm from "@/components/AuthForm";

export default function AuthPage() {
  return (
    <main className="min-h-screen bg-bg-primary flex flex-col md:flex-row">
      {/* Left Panel: Branding */}
      <section className="flex-1 border-b-2 md:border-b-0 md:border-r-2 border-border p-8 md:p-16 flex flex-col justify-between items-start">
        <Logo size="large" />

        <div className="mt-20 md:mt-0 font-mono">
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-4">
            Raw. <br />
            Unfiltered. <br />
            <span className="text-accent">VOIDFRAME.</span>
          </h1>
          <p className="text-text-muted text-sm tracking-widest uppercase max-w-sm leading-relaxed">
            Enter the void. Brutalist streaming architecture. No compromises.
          </p>
        </div>
      </section>

      {/* Right Panel: Auth */}
      <section className="flex-1 p-8 md:p-16 flex items-center justify-center bg-surface">
        <AuthForm />
      </section>
    </main>
  );
}
