import "server-only";
import nodemailer from "nodemailer";
import { serverEnv } from "./env";

export function isMailerConfigured() {
  const { smtp } = serverEnv();
  // Gmail exige identifiant et mot de passe d'application ; un relais local de test (Mailpit) non.
  return Boolean((smtp.user && smtp.pass) || (smtp.host && smtp.host !== "smtp.gmail.com"));
}

function transport() {
  const { smtp } = serverEnv();
  return nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.port === 465,
    auth: smtp.user ? { user: smtp.user, pass: smtp.pass } : undefined,
  });
}

/** Réponse envoyée depuis le tableau de bord, au visiteur. */
export async function sendReply(to: { name: string; email: string }, subject: string, body: string, original: string) {
  const { smtp } = serverEnv();
  await transport().sendMail({
    from: smtp.from,
    to: { name: to.name, address: to.email },
    subject,
    text: `${body}\n\n--\nDavid Tchegnimonhan\n\n> ${original.split("\n").join("\n> ")}`,
  });
}
