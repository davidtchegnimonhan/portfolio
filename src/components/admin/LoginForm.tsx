"use client";

import { useActionState } from "react";
import { signIn, type ActionState } from "@/app/admin/actions";
import { Field, FormError, inputClass, SubmitButton } from "./ui";

export default function LoginForm() {
  const [state, action] = useActionState<ActionState, FormData>(signIn, {});
  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <Field label="E-mail">
        {/* React 19 réinitialise le formulaire après l'action : on redonne l'adresse saisie. */}
        <input name="email" type="email" required autoComplete="username" defaultValue={state.email} className={inputClass} />
      </Field>
      <Field label="Mot de passe">
        <input name="password" type="password" required autoComplete="current-password" className={inputClass} />
      </Field>
      <Field label="Code d’authentification" hint="Code à 6 chiffres de l’application TOTP. À configurer à la première connexion.">
        <input name="code" type="text" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" className={inputClass} />
      </Field>
      <FormError error={state.error} />
      <SubmitButton pendingLabel="Connexion…">Se connecter</SubmitButton>
    </form>
  );
}
