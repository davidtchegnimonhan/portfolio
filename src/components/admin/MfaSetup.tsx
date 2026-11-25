"use client";

import { useActionState } from "react";
import Image from "next/image";
import { beginMfaEnrollment, verifyMfaEnrollment, type ActionState, type MfaSetupState } from "@/app/admin/actions";
import { Field, FormError, inputClass, SubmitButton } from "./ui";

export default function MfaSetup({ verifiedFactorId }: { verifiedFactorId?: string }) {
  const [setup, begin] = useActionState<MfaSetupState, FormData>(beginMfaEnrollment, {});
  const [verification, verify] = useActionState<ActionState, FormData>(verifyMfaEnrollment, {});

  if (verifiedFactorId) {
    return (
      <form action={verify} className="mt-6 flex flex-col gap-4">
        <input type="hidden" name="factor_id" value={verifiedFactorId} />
        <Field label="Code TOTP">
          <input name="code" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" className={inputClass} />
        </Field>
        <FormError error={verification.error} />
        <SubmitButton>Vérifier et ouvrir le backoffice</SubmitButton>
      </form>
    );
  }

  if (!setup.factorId || !setup.qrCode || !setup.secret) {
    return (
      <form action={begin} className="mt-6">
        <FormError error={setup.error} />
        <SubmitButton pendingLabel="Préparation…">Configurer l’authentification à deux facteurs</SubmitButton>
      </form>
    );
  }

  return (
    <div className="mt-6">
      <ol className="space-y-3 text-sm text-mute">
        <li>1. Scanne ce QR code avec une application TOTP (Aegis, 2FAS, Google Authenticator).</li>
        <li>2. Garde le secret de récupération hors du site, puis saisis le code généré.</li>
      </ol>
      <Image
        src={setup.qrCode.trimEnd()}
        alt="QR code d’inscription MFA"
        width={192}
        height={192}
        unoptimized
        className="my-5 h-48 w-48 rounded-xl bg-white p-3"
      />
      <p className="break-all rounded-xl border border-line p-3 font-mono text-xs">{setup.secret}</p>
      <form action={verify} className="mt-5 flex flex-col gap-4">
        <input type="hidden" name="factor_id" value={setup.factorId} />
        <Field label="Code TOTP">
          <input name="code" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" className={inputClass} />
        </Field>
        <FormError error={verification.error} />
        <SubmitButton>Vérifier et activer la MFA</SubmitButton>
      </form>
    </div>
  );
}
