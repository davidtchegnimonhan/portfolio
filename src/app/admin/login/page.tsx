import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { getAdmin } from "@/lib/admin";
import { isSupabaseConfigured } from "@/lib/env";

export default async function LoginPage() {
  if (isSupabaseConfigured && (await getAdmin())) redirect("/admin");

  return (
    <main className="dot-grid grid min-h-svh place-items-center px-5">
      <div className="w-full max-w-sm rounded-[2rem] border border-line bg-bg p-7 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
        <p className="font-mono text-xs text-mute">
          <span className="text-accent">~/david</span> $ sudo dashboard
        </p>
        <h1 className="mt-3 font-display text-4xl uppercase">Connexion</h1>
        {isSupabaseConfigured ? (
          <LoginForm />
        ) : (
          <p className="mt-6 text-sm text-mute">
            Supabase n’est pas configuré. Renseignez les variables de <code className="font-mono">.env.local</code> (voir le README).
          </p>
        )}
      </div>
    </main>
  );
}
