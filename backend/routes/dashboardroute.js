import express from "express";
import Email from "../models/emaildata.js";

const router = express.Router();

// GET /api/dashboard
// Fetch emails + extracted info + AI draft + analytics
router.get("/", async (req, res) => {
  try {
    // Fetch all emails sorted by recent
    const emails = await Email.find({})
      .sort({ sent_date: -1 })
      .select("sender subject body sent_date sentiment priority status aiResponse extracted");

    // Calculate analytics
    const totalEmails = emails.length;
    const resolvedEmails = emails.filter(e => e.status === "resolved").length;
    const pendingEmails = emails.filter(e => e.status === "pending").length;

    // Count by sentiment
    const sentimentStats = emails.reduce((acc, e) => {
      const s = e.sentiment || "Neutral";
      acc[s] = (acc[s] || 0) + 1;
      return acc;
    }, {});

    // Count by priority
    const priorityStats = emails.reduce((acc, e) => {
      const p = e.priority || "Not urgent";
      acc[p] = (acc[p] || 0) + 1;
      return acc;
    }, {});

    // Emails received in last 24 hours
    const now = new Date();
    const emailsLast24h = emails.filter(e => now - new Date(e.sent_date) <= 24 * 60 * 60 * 1000).length;

    res.json({
      emails,
      stats: {
        totalEmails,
        resolvedEmails,
        pendingEmails,
        emailsLast24h,
        sentimentStats,
        priorityStats
      }
    });
  } catch (err) {
    console.error("Error fetching dashboard data:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
