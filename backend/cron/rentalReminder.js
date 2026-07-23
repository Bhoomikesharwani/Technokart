import cron from "node-cron";
import Rental from "../models/Rental.js";
import { sendReminderEmail } from "../services/emailService.js";

const initRentalReminderCron = () => {
  // Har din subah 9 baje run hoga
  cron.schedule("0 9 * * *", async () => {
    console.log("🕐 Rental reminder cron running...");

    try {
      // Sirf active rentals fetch karo
      const rentals = await Rental.find({
        status: { $in: ["active", "picked_up"] },
      }).populate("user", "name email");

      const now = new Date();
      now.setHours(0, 0, 0, 0); // aaj ki midnight

      for (const rental of rentals) {
        const endDate = new Date(rental.endDate);
        endDate.setHours(0, 0, 0, 0);

        const diffMs = endDate - now;
        const daysLeft = Math.round(diffMs / (1000 * 60 * 60 * 24));

        const user = rental.user;
        if (!user || !user.email) continue;

        // ── 3 Din Pehle ──────────────────────────────────────────
        if (daysLeft === 3 && !rental.remindersSent.threeDays) {
          await sendReminderEmail(user.email, user.name, rental, "3days");
          rental.remindersSent.threeDays = true;
          await rental.save();
        }

        // ── 1 Din Pehle ──────────────────────────────────────────
        else if (daysLeft === 1 && !rental.remindersSent.oneDay) {
          await sendReminderEmail(user.email, user.name, rental, "1day");
          rental.remindersSent.oneDay = true;
          await rental.save();
        }

        // ── Aaj Last Day ──────────────────────────────────────────
        else if (daysLeft === 0 && !rental.remindersSent.sameDay) {
          await sendReminderEmail(user.email, user.name, rental, "sameday");
          rental.remindersSent.sameDay = true;
          await rental.save();
        }

        // ── Overdue ───────────────────────────────────────────────
        else if (daysLeft < 0 && !rental.remindersSent.overdue) {
          const daysOverdue = Math.abs(daysLeft);
          // Status bhi update karo
          rental.status = "overdue";
          await sendReminderEmail(user.email, user.name, rental, "overdue", { daysOverdue });
          rental.remindersSent.overdue = true;
          await rental.save();
        }
      }

      console.log(`✅ Rental reminder cron complete — ${rentals.length} rentals checked.`);
    } catch (err) {
      console.error("❌ Rental reminder cron failed:", err);
    }
  });

  console.log("📅 Rental reminder cron initialized (runs daily at 9:00 AM)");
};

export default initRentalReminderCron;