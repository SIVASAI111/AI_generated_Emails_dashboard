

import fs from "fs";
import csvParser from "csv-parser"; 

import Email from "./models/emaildata.js";

export default async function seedCSV() {
  

  const emails = [];
  
  return new Promise((resolve) => {
  fs.createReadStream("sample_data/Emails_Dataset.csv")
    .pipe(csvParser())
    .on("data", (row) => {
      emails.push({
        sender: row.sender,
        subject: row.subject,
        body: row.body,
        sent_date: new Date(row.sent_date),
        source: "csv",
        status: "pending",
        sentiment: null,
        priority: null,
        extracted: null
      });
    })
    .on("end", async () => {
      try {
        await Email.insertMany(emails, { ordered: false });
        console.log(`✅ ${emails.length} CSV emails inserted`);
      } catch (err) {
        console.error("⚠️ Some CSV emails were duplicates or failed to insert", err);
      }
      resolve();
    });
  });
}
