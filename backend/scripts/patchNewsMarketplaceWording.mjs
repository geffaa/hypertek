// One-off wording patch for the live "Marketplace Is Live on Base Mainnet" article
// (Don, 5 Nov review slide 31): players -> users, game items -> digital items.
// Replaces only those phrases in the stored text and clears stored translations so
// other languages fall back to the corrected English.
//
//   node scripts/patchNewsMarketplaceWording.mjs           dry run
//   node scripts/patchNewsMarketplaceWording.mjs --apply   writes
import "dotenv/config";
import mongoose from "mongoose";

const apply = process.argv.includes("--apply");
const ID = "69b80bd841b3ec0a5c21f005";

const SWAPS = [
  ["Players can buy and sell digital game items", "Users can buy and sell digital items"],
  ["Player-to-player trading", "User-to-user trading"],
];

async function main() {
  await mongoose.connect(process.env.MONGODB_URL);
  const news = mongoose.connection.db.collection("news");
  const doc = await news.findOne({ _id: new mongoose.Types.ObjectId(ID) }, { projection: { heading: 1, description: 1 } });
  if (!doc) { console.log("Article not found"); return; }

  let text = doc.description;
  for (const [from, to] of SWAPS) {
    console.log(`${text.includes(from) ? "FOUND  " : "MISSING"} "${from}" -> "${to}"`);
    text = text.replace(from, to);
  }
  if (text === doc.description) { console.log("Nothing to change."); return; }
  if (!apply) { console.log("\nDry run only. Re-run with --apply to write."); return; }

  await news.updateOne({ _id: doc._id }, { $set: { description: text, translations: {}, updatedAt: new Date() } });
  console.log("\nApplied.");
}

main()
  .catch((err) => { console.error(err); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
