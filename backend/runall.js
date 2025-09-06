import seedCSV from "./seederEmail.js";
// import fetchEmails from "./fetchEmailData.js";
import enrichEmails from "./enrichEmail.js";

export default async function runAll() {
  console.log("🚀 Running all email tasks...");

  await seedCSV();        // CSV seed
  // await fetchEmails();    // Fetch Gmail emails
  await enrichEmails();   // Enrich all unprocessed emails

  console.log("🎉 All tasks completed");
}
