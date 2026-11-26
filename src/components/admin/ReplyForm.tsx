"use client";

import { useActionState, useEffect, useRef } from "react";
import { replyToMessage, type ActionState } from "@/app/admin/actions";
import { Field, FormError, inputClass, SubmitButton } from "./ui";

export default function ReplyForm({ id, name, subject }: { id: string; name: string; subject: string }) {
  const [state, action] = useActionState<ActionState, FormData>(replyToMessage, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="flex h-fit flex-col gap-4 rounded-3xl border border-line bg-surface p-5 md:p-7 xl:sticky xl:top-10">
      <input type="hidden" name="message_id" value={id} />
      <h2 className="font-display text-2xl uppercase">Répondre à {name}</h2>
      <Field label="Sujet">
        <input name="subject" defaultValue={state.values?.subject ?? subject} className={inputClass} />
      </Field>
      <Field label="Message" hint="Envoyé depuis davidtchegnimonhan@gmail.com, avec le message d’origine cité.">
        <textarea name="body" required rows={10} defaultValue={state.values?.body} className={`${inputClass} resize-y`} />
      </Field>
      <FormError error={state.error} />
      {state.ok && <p className="rounded-xl bg-accent/15 px-4 py-2.5 text-sm">Réponse envoyée.</p>}
      <div>
        <SubmitButton pendingLabel="Envoi…">Envoyer la réponse</SubmitButton>
      </div>
    </form>
  );
}
