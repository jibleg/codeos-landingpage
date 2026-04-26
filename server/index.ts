import "dotenv/config";
import express from "express";
import nodemailer from "nodemailer";

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  CONTACT_TO,
  SERVER_PORT = "3001",
} = process.env;

if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
  console.error(
    "[server] Faltan variables de entorno. Revisa .env (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO)."
  );
  process.exit(1);
}

const port = Number(SMTP_PORT);
const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port,
  secure: port === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

const app = express();
app.use(express.json({ limit: "32kb" }));

const escape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

app.post("/api/contact", async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const email = String(req.body?.email ?? "").trim();
  const company = String(req.body?.company ?? "").trim();
  const message = String(req.body?.message ?? "").trim();

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Campos requeridos faltantes." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Email inválido." });
  }
  if (name.length > 120 || email.length > 200 || company.length > 200 || message.length > 5000) {
    return res.status(400).json({ error: "Contenido demasiado largo." });
  }

  const subject = `Nuevo mensaje de ${name}${company ? ` (${company})` : ""}`;
  const text = `Nombre: ${name}
Email: ${email}
Empresa: ${company || "—"}

Mensaje:
${message}`;
  const html = `
    <div style="font-family:Inter,system-ui,sans-serif;line-height:1.6;color:#0f0f14;max-width:560px">
      <h2 style="margin:0 0 12px">Nuevo mensaje desde codeos.mx</h2>
      <table style="border-collapse:collapse;font-size:14px">
        <tr><td style="padding:4px 12px 4px 0;color:#6e6e7a">Nombre</td><td><strong>${escape(name)}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#6e6e7a">Email</td><td><a href="mailto:${escape(email)}">${escape(email)}</a></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#6e6e7a">Empresa</td><td>${escape(company) || "—"}</td></tr>
      </table>
      <hr style="border:none;border-top:1px solid #e6e6ec;margin:18px 0" />
      <div style="white-space:pre-wrap;font-size:15px">${escape(message)}</div>
    </div>`;

  try {
    await transporter.sendMail({
      from: `"codeos.mx" <${SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: `${name} <${email}>`,
      subject,
      text,
      html,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error("[server] sendMail error:", err);
    res.status(502).json({ error: "No se pudo enviar el correo." });
  }
});

app.listen(Number(SERVER_PORT), () => {
  console.log(`[server] listening on http://localhost:${SERVER_PORT}`);
});
