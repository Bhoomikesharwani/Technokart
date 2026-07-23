import nodemailer from "nodemailer";

// ── Transporter Setup ──────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,       // tumhari Gmail ID
    pass: process.env.EMAIL_PASS,       // Gmail App Password (not actual password)
  },
});

// ── Email Templates ────────────────────────────────────────────────

const baseTemplate = (content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    body { font-family: 'Segoe UI', sans-serif; background: #FFF8F0; margin: 0; padding: 0; }
    .container { max-width: 560px; margin: 40px auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 24px rgba(255,107,44,0.10); }
    .header { background: #FF6B2C; padding: 32px 36px; }
    .header h1 { color: white; margin: 0; font-size: 26px; font-weight: 900; letter-spacing: -0.5px; }
    .header p { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 14px; }
    .body { padding: 32px 36px; }
    .card { background: #FFF8F0; border-radius: 14px; padding: 20px 24px; margin: 20px 0; border: 1px solid rgba(255,107,44,0.12); }
    .card-row { display: flex; justify-content: space-between; align-items: center; margin: 8px 0; }
    .label { color: #9CA3AF; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
    .value { color: #1A1A2E; font-size: 14px; font-weight: 700; }
    .badge { display: inline-block; background: #FF6B2C; color: white; font-size: 11px; font-weight: 800; padding: 4px 12px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.06em; }
    .badge-warning { background: #F59E0B; }
    .badge-danger { background: #EF4444; }
    .btn { display: block; background: #FF6B2C; color: white; text-decoration: none; text-align: center; padding: 14px 28px; border-radius: 12px; font-weight: 800; font-size: 15px; margin: 24px 0 8px; }
    .footer { padding: 20px 36px; background: #FFF0E8; text-align: center; }
    .footer p { color: #9CA3AF; font-size: 11px; margin: 0; }
  </style>
</head>
<body>
  <div class="container">
    ${content}
    <div class="footer">
      <p>© ${new Date().getFullYear()} Rentor · Campus Rental Platform</p>
      <p style="margin-top:4px">Agar aapne rental return kar diya hai, please ignore karein.</p>
    </div>
  </div>
</body>
</html>
`;

// ── 3 Din Pehle Reminder ──────────────────────────────────────────
const threeDayReminderTemplate = (userName, rental) => baseTemplate(`
  <div class="header">
    <h1>⏰ Rental Reminder</h1>
    <p>Aapki rental 3 din mein expire ho rahi hai</p>
  </div>
  <div class="body">
    <p style="color:#1A1A2E;font-size:15px">Namaste <strong>${userName}</strong>,</p>
    <p style="color:#6B7280;font-size:14px;line-height:1.6">
      Aapki <strong>${rental.product.name}</strong> ki rental deadline nazar aa rahi hai. Please return karne ki tayyari kar lein ya extension request karein.
    </p>
    <div class="card">
      <div class="card-row"><span class="label">Product</span><span class="value">${rental.product.name}</span></div>
      <div class="card-row"><span class="label">Category</span><span class="value">${rental.product.category}</span></div>
      <div class="card-row"><span class="label">Due Date</span><span class="value" style="color:#FF6B2C">${new Date(rental.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></div>
      <div class="card-row"><span class="label">Security Deposit</span><span class="value" style="color:#10B981">₹${rental.depositAmount} (Refundable)</span></div>
      <div class="card-row"><span class="label">Status</span><span class="badge">${rental.status.toUpperCase()}</span></div>
    </div>
    <p style="color:#6B7280;font-size:13px;background:#FEF3C7;padding:12px 16px;border-radius:10px;border-left:3px solid #F59E0B">
      ⚠️ Late return par <strong>₹${rental.lateFeePerDay}/day</strong> ka fee lagega.
    </p>
    <a href="${process.env.CLIENT_URL}/rentals/${rental._id}" class="btn">🔍 Rental Dekho</a>
  </div>
`);

// ── 1 Din Pehle Reminder ──────────────────────────────────────────
const oneDayReminderTemplate = (userName, rental) => baseTemplate(`
  <div class="header" style="background:#F59E0B">
    <h1>⚡ Kal Due Hai!</h1>
    <p>Sirf 1 din bacha hai return karne ka</p>
  </div>
  <div class="body">
    <p style="color:#1A1A2E;font-size:15px">Namaste <strong>${userName}</strong>,</p>
    <p style="color:#6B7280;font-size:14px;line-height:1.6">
      Aapki <strong>${rental.product.name}</strong> <strong style="color:#F59E0B">kal return karni hai</strong>. Please pickup point par return kar dein, warna late fee apply hogi.
    </p>
    <div class="card">
      <div class="card-row"><span class="label">Product</span><span class="value">${rental.product.name}</span></div>
      <div class="card-row"><span class="label">Due Date</span><span class="value" style="color:#F59E0B">${new Date(rental.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></div>
      <div class="card-row"><span class="label">Status</span><span class="badge badge-warning">URGENT</span></div>
    </div>
    <a href="${process.env.CLIENT_URL}/rentals/${rental._id}" class="btn" style="background:#F59E0B">📦 Abhi Return Karo</a>
  </div>
`);

// ── Aaj Ka Din Reminder ───────────────────────────────────────────
const sameDayReminderTemplate = (userName, rental) => baseTemplate(`
  <div class="header" style="background:#EF4444">
    <h1>🚨 Aaj Last Day!</h1>
    <p>Aaj return karna zaroori hai</p>
  </div>
  <div class="body">
    <p style="color:#1A1A2E;font-size:15px">Namaste <strong>${userName}</strong>,</p>
    <p style="color:#6B7280;font-size:14px;line-height:1.6">
      <strong style="color:#EF4444">Aaj aakhri din hai!</strong> Aapki <strong>${rental.product.name}</strong> aaj return karni hai. Agar aaj return nahi ki toh kal se late fee start ho jayegi.
    </p>
    <div class="card">
      <div class="card-row"><span class="label">Product</span><span class="value">${rental.product.name}</span></div>
      <div class="card-row"><span class="label">Deadline</span><span class="value" style="color:#EF4444">AAJ — ${new Date(rental.endDate).toLocaleDateString("en-IN")}</span></div>
      <div class="card-row"><span class="label">Late Fee</span><span class="value" style="color:#EF4444">₹${rental.lateFeePerDay}/day kal se</span></div>
    </div>
    <a href="${process.env.CLIENT_URL}/rentals/${rental._id}" class="btn" style="background:#EF4444">⚡ Turant Return Karo</a>
  </div>
`);

// ── Overdue Reminder ──────────────────────────────────────────────
const overdueReminderTemplate = (userName, rental, daysOverdue) => baseTemplate(`
  <div class="header" style="background:#7C3AED">
    <h1>❌ Rental Overdue!</h1>
    <p>Late fee apply ho chuki hai</p>
  </div>
  <div class="body">
    <p style="color:#1A1A2E;font-size:15px">Namaste <strong>${userName}</strong>,</p>
    <p style="color:#6B7280;font-size:14px;line-height:1.6">
      Aapki <strong>${rental.product.name}</strong> ki deadline ${daysOverdue} din pehle thi. Ab late fee lag rahi hai. Please jald se jald return karein.
    </p>
    <div class="card" style="border-color:#EF4444">
      <div class="card-row"><span class="label">Product</span><span class="value">${rental.product.name}</span></div>
      <div class="card-row"><span class="label">Was Due On</span><span class="value" style="color:#EF4444">${new Date(rental.endDate).toLocaleDateString("en-IN")}</span></div>
      <div class="card-row"><span class="label">Days Overdue</span><span class="value" style="color:#EF4444">${daysOverdue} din</span></div>
      <div class="card-row"><span class="label">Total Late Fee</span><span class="value" style="color:#EF4444">₹${daysOverdue * rental.lateFeePerDay}</span></div>
      <div class="card-row"><span class="label">Status</span><span class="badge badge-danger">OVERDUE</span></div>
    </div>
    <a href="${process.env.CLIENT_URL}/rentals/${rental._id}" class="btn" style="background:#7C3AED">📞 Help Chahiye?</a>
  </div>
`);

// ── Extension Approved ────────────────────────────────────────────
const extensionApprovedTemplate = (userName, rental, extensionDays, newDate) => baseTemplate(`
  <div class="header" style="background:#10B981">
    <h1>✅ Extension Approved!</h1>
    <p>Tumhari request accept ho gayi</p>
  </div>
  <div class="body">
    <p style="color:#1A1A2E;font-size:15px">Namaste <strong>${userName}</strong>,</p>
    <p style="color:#6B7280;font-size:14px;line-height:1.6">
      Aapki <strong>${rental.product.name}</strong> ke liye <strong>${extensionDays} din ka extension approve</strong> ho gaya hai. Naya return date neeche dekho.
    </p>
    <div class="card">
      <div class="card-row"><span class="label">Product</span><span class="value">${rental.product.name}</span></div>
      <div class="card-row"><span class="label">Extension</span><span class="value" style="color:#10B981">+${extensionDays} din</span></div>
      <div class="card-row"><span class="label">New Due Date</span><span class="value" style="color:#10B981">${new Date(newDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></div>
    </div>
    <a href="${process.env.CLIENT_URL}/rentals/${rental._id}" class="btn" style="background:#10B981">🎉 Rental Dekho</a>
  </div>
`);

// ── Send Functions ────────────────────────────────────────────────

export const sendReminderEmail = async (userEmail, userName, rental, type, extra = {}) => {
  let subject, html;

  switch (type) {
    case "3days":
      subject = `⏰ Reminder: ${rental.product.name} 3 din mein due hai`;
      html = threeDayReminderTemplate(userName, rental);
      break;
    case "1day":
      subject = `⚡ Urgent: ${rental.product.name} kal return karni hai!`;
      html = oneDayReminderTemplate(userName, rental);
      break;
    case "sameday":
      subject = `🚨 Aaj Last Day: ${rental.product.name} aaj return karo!`;
      html = sameDayReminderTemplate(userName, rental);
      break;
    case "overdue":
      subject = `❌ Overdue: ${rental.product.name} — ₹${extra.daysOverdue * rental.lateFeePerDay} late fee`;
      html = overdueReminderTemplate(userName, rental, extra.daysOverdue);
      break;
    case "extension_approved":
      subject = `✅ Extension Approved: ${rental.product.name}`;
      html = extensionApprovedTemplate(userName, rental, extra.extensionDays, extra.newDate);
      break;
    default:
      throw new Error("Invalid email type");
  }

  await transporter.sendMail({
    from: `"Rentor 🏠" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject,
    html,
  });

  console.log(`📧 Email sent [${type}] to ${userEmail}`);
};