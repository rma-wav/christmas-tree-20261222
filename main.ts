// One Line: The Christmas Tree's Complaint on Christmas Morning
// A single line (<=200 chars) spoken by the tree itself on Christmas
// morning. Node 22, stdlib only, no network, fully deterministic.
//
// METHOD
// Brief constraints: tree's own voice; complaint after holding ornaments,
// lights and star all night while everyone slept; stood decorated for
// weeks; watered late; bumped by presents; climbed by the cat; kids
// tearing paper at 6am. Specific grievance + twist in the last words.
// Target 85-125 chars so the joke lands in one breath.
//
// Candidate generation: 24 candidates across 5 families.
//  A. Crooked star / empty water bowl (the overnight shift)
//  B. Cat climb / presents bumped into the trunk
//  C. Tinsel & ornament worn since December 1 (weeks decorated)
//  D. Kids tearing paper at 6am / everyone else slept
//  E. Blinking lights / no sleep, no thanks, disposal dread
//
//  A1 All night I held your crooked star on an empty water bowl, and this is the thanks I get: needle confetti.
//  A2 I held the star crooked all night, water bowl dry since Tuesday, so enjoy the needles in your socks.
//  A3 Nobody refilled my water, nobody straightened the star, but sure, merry Christmas to everyone who slept.
//  A4 Eight hours holding a crooked star with a dry bowl and blinking lights, and I am the one called festive.
//  A5 My water bowl is empty, the star leans left, and somehow I am still expected to sparkle for photos.
//  B1 The cat climbed me twice, presents bruised my trunk all week, and at dawn I am shedding on both of them.
//  B2 Your cat used me as a ladder, your gifts keep kicking my trunk, so the ornaments are coming down with me.
//  B3 I survived the cat, the presents, and three weeks of tinsel, only to be woken by wrapping paper at six.
//  B4 Tell the cat my branches are not stairs and tell the presents my trunk is not a bumper, merry Christmas.
//  B5 The cat got the top branch, the presents got the floor, and I got blamed for every fallen ornament.
//  C1 I have worn this tinsel since December 1, been watered twice, and now I must glow while children scream.
//  C2 Three weeks in the same ornaments, lights blinking in my eyes, and nobody asked if the tree was tired.
//  C3 This ornament has hung on me since December 1; I have earned a nap, a drink, and a straighter star.
//  C4 Decorated since December 1, watered when remembered, photographed daily, thanked never: merry Christmas.
//  C5 I stood here for weeks wearing your tinsel like a uniform, so forgive the needles on the good rug.
//  D1 You all slept while I held the lights; now it is 6am, paper is flying, and I am dropping needles in protest.
//  D2 Six in the morning, paper tearing, kids shouting, and the tree who guarded the presents gets no coffee.
//  D3 I watched the presents all night so your kids could shred paper at dawn; a little water would be nice.
//  D4 Everyone slept, I blinked all night, and my reward is wrapping paper up to my lowest branch by 6:05.
//  D5 Merry Christmas from the only one awake all night: the star is crooked and the kids found the loud toys.
//  E1 Blinking all night, thirsty since Tuesday, star crooked, cat-scarred: I am not festive, I am furniture.
//  E2 I held your ornaments, lights and star while you dreamed, so my gift to you is needles until February.
//  E3 Enjoy the photos; by January I will be on the curb remembering who never refilled the water bowl.
//  E4 Call me magical one more time and I will drop every ornament before the kids reach the big presents.
//
// Scoring (5 axes, 1-5 each: voice=tree speaks, specific=concrete grievance,
// twist=last-words turn, brevity=85-125 sweet spot, image=instant picture):
//  A1 5/5/4/4/5=23   A2 5/5/5/4/5=24   A3 4/5/3/4/4=20
//  A4 5/5/4/4/4=22   A5 4/5/3/5/4=21   B1 5/5/4/3/5=22
//  B2 5/5/4/4/5=23   B3 5/5/4/4/5=23   B4 4/5/3/4/5=21
//  B5 4/4/4/5/4=21   C1 5/5/3/4/5=22   C2 5/4/3/4/4=20
//  C3 5/5/4/5/4=23   C4 5/5/4/4/4=22   C5 5/5/4/4/5=23
//  D1 5/5/4/3/5=22   D2 5/4/5/4/5=23   D3 5/5/3/4/4=21
//  D4 5/5/4/4/5=23   D5 5/4/4/4/4=21   E1 5/5/5/4/5=24
//  E2 5/5/5/4/4=23   E3 4/5/5/4/5=23   E4 5/4/4/4/5=22
//
// Pairwise top 5 (A2, E1, A1, C3, D2):
//  A2 vs E1: E1 stacks four grievances, reads like a list; A2 keeps two
//    concrete props (crooked star, dry bowl) and a sock-needle payoff
//    the reader has physically felt. A2 wins on image.
//  A2 vs A1: A1's "needle confetti" is cute but soft; A2's needles in
//    socks is a revenge the tree can actually deliver. A2 wins on twist.
//  A2 vs C3: C3 is charming, not complaining; brief wants a complaint.
//    A2 wins on voice.
//  A2 vs D2: D2's coffee gag is human, not tree; A2 stays arboreal.
//    A2 wins on voice and specificity.
//  Winner: A2, then compressed (below).
//
// Three compressions of the winner:
//  v1 I held the star crooked all night, water bowl dry since Tuesday,
//     so enjoy the needles in your socks.               (100 chars)
//  v2 All night I held your crooked star, water bowl dry since Tuesday,
//     so enjoy the needles in your socks.               (101 chars)
//  v3 Merry Christmas: all night I held your crooked star, water bowl
//     dry since Tuesday, so enjoy the needles in your socks. (118 chars)
//  v3 chosen: the sarcastic greeting anchors Christmas morning, "all
//  night" front-loads the overnight shift, "your crooked star" assigns
//  blame, "dry since Tuesday" is the specific neglect, and the
//  sock-needle revenge lands as the final twist. Inside 85-125.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Merry Christmas: all night I held your crooked star, water bowl dry since Tuesday, so enjoy the needles in your socks.";

const OUTPUT_FILE = "entry.txt";
const MAX_ENTRY_CHARS = 200;

const entryChars = [...ENTRY].length;
if (entryChars < 1 || entryChars > MAX_ENTRY_CHARS || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry must be 1-${MAX_ENTRY_CHARS} characters, got ${entryChars}.`,
  );
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, OUTPUT_FILE), ENTRY + "\n", "utf8");
console.log(ENTRY);
