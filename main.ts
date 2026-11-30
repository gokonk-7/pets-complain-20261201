// Pets Complain: One Line, One Laugh
// Competition: u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
//
// The entry is a single line of text: a complaint a pet cat makes about its
// human, in the cat's own voice. The program writes that line, and only that
// line, to /output/entry.txt — no trailing newline, deterministic, every run.
//
// ---------------------------------------------------------------------------
// How the line was chosen
// ---------------------------------------------------------------------------
// Judge criteria, in order: (1) one-line pet complaint in the animal's
// voice; (2) an actual joke that lands on first read, not a warm
// observation; (3) sounds like one particular animal's day, built from
// small grievances of pet life; (4) one tight line, no setup, no filler;
// (5) FRESH — explicitly not walks, dinner, or the vacuum.
//
// Six genuinely different angles were brainstormed and scored:
//
//  A. Cat vs. the human's video calls — the cat sits on the keyboard in
//     every meeting and still gets introduced as "the cat". Funny, but it
//     leans on the human's work life, not the cat's day, and drifts toward
//     a person in a fur coat (criterion 3 weak).
//  B. Dog vs. the human's dating life — the dog vets every date who stays
//     past 9pm. Specific and funny, but the joke is really about the
//     human's love life; the dog is a bystander (criterion 3 weak).
//  C. Dog as unpaid IT support / doorbell / alarm clock — "my salary is a
//     biscuit you already ate half of". Good grievance, but it lists three
//     jobs in one line, so it reads as a list, not one tight line
//     (criterion 4 weak).
//  D. Dog files a noise complaint about the human's snoring. A real laugh,
//     but "noise complaint" is a human-bureaucracy frame; the dog's voice
//     thins out (criterion 1 weak).
//  E. Cat vs. the glowing rectangle — the human stares at a phone for six
//     hours and calls the cat lazy for napping. Strong reversal joke and
//     very fresh, but the grievance (screen time) belongs to the human's
//     day as much as the cat's (criterion 3 only middling).
//  F. Cat vs. the human's shower singing — the human howls in the shower
//     every morning and the neighbours blame the cat. The blame lands on
//     the animal, the behaviour (hiding under the bed) is unmistakably
//     cat, and the joke is visible on first read. Strongest on criteria
//     2, 3 and 5. WINNER.
//
// Variants of angle F, drafted and rejected:
//  F1. "You sing in the shower like the house is on fire, and I'm the one
//      blamed for the yowling." — good, but "like the house is on fire"
//      is a second image competing with the punchline; 89 chars of two
//      jokes instead of one.
//  F2. "You howl in the shower every morning and the neighbours think it's
//      me." — the sharpest single joke, but at 70 chars it ends before the
//      cat's own day is shown; the hiding behaviour was missing.
//  F3. "You howl in the shower every morning and the neighbours think it's
//      me — I'm the one they glare at." — repeats the blame beat twice;
//      the second clause adds no new information.
//  F4. "You howl in the shower every morning and the neighbours think it's
//      me, so I hide under the bed." — good, but the punchline ("think
//      it's me") lands mid-line and the line ends on the softer hiding
//      beat. Joke structure wants the laugh last.
//  F5. "I hide under the bed every morning because you howl in the shower
//      and the neighbours think it's me." — the hiding comes first, the
//      cause follows, and it ends on the punchline. 99 chars. Its one
//      weakness: "because" makes the line slightly explanatory, a mini
//      setup inside the complaint, and criterion 4 wants no setup.
//  F6 (CHOSEN). "I hide under the bed every morning while you howl in the
//      shower — the neighbours think it's me." — same joke as F5, but
//      "while" replaces "because", so the two actions run in parallel
//      instead of one explaining the other, and the em dash gives the
//      punchline its own beat at the end. Keeps "every morning" (the daily
//      routine is what makes it one particular cat's day). 95 characters,
//      97 bytes (the em dash is one character, three bytes in UTF-8).
//
// Rejected angles A–E and variants F1–F5 are documented here so the choice
// is auditable; none of their wording appears in the entry line.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. Exactly one line, 1-140 characters, no trailing newline.
const ENTRY =
  "I hide under the bed every morning while you howl in the shower — the neighbours think it's me.";

// Gate: the scorer requires UTF-8 text of 1 to 140 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `entry must be 1-140 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
