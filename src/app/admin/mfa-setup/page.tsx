import { redirect } from "next/navigation";
import MfaSetup from "@/components/admin/MfaSetup";
import { serverEnv } from "@/lib/env";
import { sessionClient } from "@/lib/supabase";

export default async function MfaSetupPage() {
  const supabase = await sessionClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  const email = user?.email?.toLowerCase();
  if (error || !user || !email || !serverEnv().adminEmails.includes(email)) redirect("/admin/login");

  const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (assuranceError) throw new Error(`Vérification MFA impossible : ${assuranceError.message}`);
  if (assurance.currentLevel === "aal2") redirect("/admin");

  const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors();
  if (factorsError) throw new Error(`Chargement des facteurs MFA impossible : ${factorsError.message}`);

  return (
    <main className="dot-grid grid min-h-svh place-items-center px-5 py-10">
      <section className="w-full max-w-lg rounded-[2rem] border border-line bg-bg p-7 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
        <p className="font-mono text-xs text-accent">SECURITY / MFA</p>
        <h1 className="mt-3 font-display text-4xl uppercase">Sécuriser le backoffice</h1>
        <p className="mt-4 text-sm leading-relaxed text-mute">
          Un second facteur TOTP est obligatoire pour consulter les messages, les données visiteurs et modifier le site.
          Enregistre le secret dans un gestionnaire sécurisé.
        </p>
        <MfaSetup verifiedFactorId={factors.totp[0]?.id} />
      </section>
    </main>
  );
}
