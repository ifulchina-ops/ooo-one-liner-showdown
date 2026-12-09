// Out-of-Office One-Liner Showdown entry.
//
// Writes one out-of-office auto-reply line to /output/entry.txt.
// Gate: UTF-8 text, 1 to 120 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

// Candidate lines scored on specificity, twist, brevity, universality:
// 1. "I'm away until Monday — if it's urgent, email me twice so future
//    me knows past you meant it." (funny, but asks the sender to work)
// 2. "Out of office until Monday: my inbox is resting, but my reply
//    will arrive with holiday energy." (warm, a little generic)
// 3. "I'm away and unreachable, which is also how I describe my inbox
//    on normal days. Back Monday!" (dry, slightly self-deprecating)
// 4. "I'm on leave until Monday, somewhere between no signal and no
//    meetings, and honestly thriving." (specific, warm — the backup)
// 5. "Away until Monday: for urgent things, imagine my calm voice
//    saying 'we'll sort it Monday.'" (warm, present, settable — pick)
// 6. "I'm out of office until Monday — my laptop is closed and my
//    brain is finally buffering less." (silly, less warm)
// 7. "On leave until Monday: I'll reply then, probably with sand
//    still metaphorically in my shoes." (charming, needs unpacking)
// 8. "Away until Monday: my inbox has no signal, but my Monday self
//    sends warm regards." (gentle, softer punch)
// Revised after a phone-glance read: "anything urgent" is warmer than
// "urgent things", and dropping the nested quotes lets the calm-voice
// line land in one glance instead of two.
const LINE =
  "Away until Monday — for anything urgent, imagine my calm voice saying: we'll sort it Monday.";

function main(): void {
  if (!LINE.trim() || LINE.includes("\n") || [...LINE].length > 120) {
    throw new Error("entry line fails the gate");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
  console.log(LINE);
}

main();
