


import Email from "./models/emaildata.js";
import { getSentiment, getPriority, extractInfo } from "./servicesenrichment/nlpservice.js";
import { generateDraft } from "./servicesenrichment/aidraftservice.js";

/**
 * Utility function to pause execution for given milliseconds
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Enrich emails with sentiment, priority, extracted info,
 * and generate AI draft responses if not already present.
 */
export default async function enrichAndDraftEmails() {
  const cursor = Email.find({
    $or: [
      { sentiment: { $exists: false } },
      { priority: { $exists: false } },
      { extracted: { $exists: false } },
      { aiResponse: { $exists: false } }
    ]
  }).cursor();

  let enrichedCount = 0;
  let draftCount = 0;

  for (let doc = await cursor.next(); doc != null; doc = await cursor.next()) {
    const text = `${doc.subject}\n${doc.body}`;

    // NLP enrichment
    const sentiment = getSentiment(text);
    const priority = getPriority(text);
    const extracted = extractInfo(text);

    const updateObj = { sentiment, priority, extracted };

    // AI draft generation only if not present
    if (!doc.aiResponse) {
      try {
        const aiDraft = await generateDraft(doc); // generate AI draft
        updateObj.aiResponse = aiDraft;
        updateObj.status = "drafted";
        draftCount++;

        // Wait 1 second between API calls to avoid rate limit
        await sleep(1000);
      } catch (err) {
        console.error(`⚠️ Failed to generate draft for ${doc._id}:`, err.message);
      }
    }

    await Email.updateOne({ _id: doc._id }, { $set: updateObj });
    enrichedCount++;
  }

  console.log(`✅ Enriched ${enrichedCount} emails`);
  console.log(`✉️ Draft generated for ${draftCount} emails`);
}
