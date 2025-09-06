



import imaps from "imap-simple";
import { simpleParser } from "mailparser";

import Email from "./models/emaildata.js";
import dotenv from "dotenv";
dotenv.config();

const SUBJECT_KEYWORDS = ["support","query","request","help"];

export default async function fetchEmails() {
  

  try {
    const config = {
      imap: {
        user: process.env.GMAIL_USER,
        password: process.env.GMAIL_PASSWORD,
        host: "imap.gmail.com",
        port: 993,
        tls: true,
        tlsOptions: { rejectUnauthorized: false },
        authTimeout: 3000
      }
    };

    const connection = await imaps.connect(config);
    await connection.openBox("INBOX");

    const messages = await connection.search(["ALL"], { bodies: [''], struct: true, markSeen: false });

    let inserted = 0, skipped = 0;

    for (const item of messages) {
      const allParts = item.parts.map(p => p.body).join("\n");
      const parsed = await simpleParser(allParts);

      const sender = parsed.from?.value?.[0]?.address || "";
      const subject = parsed.subject || "";
      const body = parsed.text || parsed.html || "";
      const sent_date = parsed.date || new Date();

      if (!sender || !subject) { skipped++; continue; }

      const subjectLower = subject.toLowerCase();
      if (!SUBJECT_KEYWORDS.some(word => subjectLower.includes(word))) { skipped++; continue; }

      const doc = { sender: sender.toLowerCase(), subject, body, sent_date, source: "imap", status: "pending", sentiment: null, priority: null, extracted: null };

      const result = await Email.findOneAndUpdate(
        { sender: doc.sender, subject: doc.subject, sent_date: doc.sent_date },
        { $setOnInsert: doc },
        { upsert: true, new: false }
      );

      if (!result) inserted++; else skipped++;
    }

    await connection.end();
    console.log(`📊 IMAP fecting data from mail: Inserted=${inserted}, Skipped=${skipped}`);

  } catch (err) {
    console.error("❌ IMAP fetch error:", err);
  }
}

