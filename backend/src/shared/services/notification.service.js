import { prisma } from "../../config/db.js";
import { logger } from "../../config/logger.js";
import { sendEmail } from "./email.service.js";
import { z } from "zod";

const escapeHtml = value => String(value ?? "")
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

export async function notifyFormAdmins(form, submission) {
  const setting = await prisma.setting.findUnique({
    where: { key: "contact_routing_settings" }, select: { value: true }
  });
  const list = setting?.value?.content?.notifyEmails;
  if (!Array.isArray(list)) return;
  const recipients = [...new Set(list.filter(v => typeof v === "string")
    .map(v => v.trim().toLowerCase()).filter(v => z.string().email().safeParse(v).success))];
  if (!recipients.length) return;

  const date = new Date(submission.createdAt).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata", hour12: true
  }) + " IST";
  const rows = form.schema.fields.map(field => [
    field.label, Object.hasOwn(submission.payload, field.key)
      ? submission.payload[field.key] ?? "—" : "—"
  ]);
  rows.push(["Form slug", form.slug], ["Submitted at", date]);
  const text = [form.title, ...rows.map(([k,v]) => k + ": " + v)].join("\n");
  const html = `<div style="max-width:600px;margin:auto;font:15px Arial;color:#172d31;border:1px solid #ddd">
    <div style="background:#06232b;color:white;padding:22px;border-bottom:3px solid #7ba641">
      <strong style="font-size:22px">NatureCube</strong><br>Living Art Under Water
    </div>
    <div style="padding:22px"><h2>New Enquiry</h2>
    <p>Form: ${escapeHtml(form.title)}</p>
    <table style="width:100%;border-collapse:collapse;table-layout:fixed">
      ${rows.map(([k,v]) => `<tr>
        <td style="width:34%;color:#556;padding:10px 4px;border-bottom:1px solid #eee;vertical-align:top;overflow-wrap:anywhere">${escapeHtml(k)}</td>
        <td style="padding:10px 4px;border-bottom:1px solid #eee;overflow-wrap:anywhere">${escapeHtml(v).replace(/\r?\n/g, "<br>")}</td>
      </tr>`).join("")}
    </table></div></div>`;
  const subject = "NatureCube | New enquiry | " + form.title.replace(/[\r\n]/g, " ");
  for (let i = 0; i < recipients.length; i += 3) {
    const results = await Promise.allSettled(recipients.slice(i, i + 3)
      .map(to => sendEmail({ to, subject, html, text })));
    results.forEach((result, index) => {
      if (result.status === "rejected") {
        logger.error({ submissionId: submission.id, recipientIndex: i + index,
          code: result.reason?.code }, "Form notification failed");
      }
    });
  }
}