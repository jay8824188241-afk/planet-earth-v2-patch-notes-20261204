import { mkdirSync, writeFileSync } from "node:fs";

const sections: string[] = [
  "PLANET EARTH v2.0 — PATCH NOTES",
  "Build: v2.0.0 (Season: Turning of the Year)",
  "",
  "[SUMMARY]",
  "v2.0 is a stability-and-rhythm release: the planet now runs on readable cycles (seasons, moon phases, tides, and a water loop) instead of one-off surprises. Nothing you built in v1.x is removed; climates, coastlines, and ecosystems are rebalanced around those cycles so long-term planning finally pays off.",
  "",
  "[UPGRADE NOTES]",
  "- No action is required: the update applies automatically and existing settlements, forests, and coastlines carry over unchanged.",
  "- Expect a one-season adjustment period while rainfall and temperature settle into the new bands; gardens planted under v1.x assumptions may need one replanting.",
  "- If you live at high latitude, review your winter daylight plan before the dormancy phase begins (see Known Issues).",
  "",
  "[NEW FEATURES]",
  "- Seasons now rotate on a predictable 12-month cycle with four distinct phases: thaw, bloom, harvest, and dormancy. Each phase changes daylight length, temperature bands, and which crops are viable.",
  "- Added the Moon as a permanent night-light fixture: cycles through eight phases every 29.5 days, drives tides, and improves night navigation without extra energy cost.",
  "- Oceans received a current system: warm currents move heat toward the poles, cold currents return nutrients to surface waters. Coastal climates are now noticeably milder than inland ones at the same latitude.",
  "",
  "[BALANCE CHANGES]",
  "- Rainfall redistributed: equatorial regions keep a generous allocation, mid-latitudes receive moderate seasonal rain, and subtropical belts near 30 degrees latitude are drier by design. This is intentional, not a bug — it creates deserts, which support their own specialized builds.",
  "- Predator/prey ratios tuned so no single species can snowball indefinitely: when herbivore populations spike, predator efficiency rises; when prey crashes, predators reproduce more slowly. Expect oscillation, not extinction spirals.",
  "- Volcanic activity reduced to a low background rate. Eruptions still reset local terrain and fertilize soil, but the old 'continent-splitting every Tuesday' cadence has been retired.",
  "- Day/night cycle locked at roughly 24 hours with a stable axial tilt of 23.5 degrees, so seasonal extremes stay survivable across most latitudes.",
  "",
  "[QUALITY OF LIFE]",
  "- Gravity is now consistent everywhere on the surface (about 9.8 m/s^2). The previous patch where gravity felt stronger on Monday mornings was a perception issue and has been left as-is.",
  "- Fresh water is automatically recycled through evaporation, condensation, and precipitation. Players no longer need to manually refill rivers.",
  "- Soil fertility regenerates after fallow periods, rewarding crop rotation instead of permanent monoculture.",
  "",
  "[KNOWN ISSUES]",
  "- Weather still auto-updates without asking and occasionally reboots mid-commute (rain to hail to sunshine within one trip). Workaround: wear layers, carry an umbrella, and act like you planned it.",
  "- Mosquitoes remain overtuned in humid lowlands at dusk. No nerf is scheduled; recommended counterplay is long sleeves, standing-water removal, and bats.",
  "- The northern-hemisphere winter daylight budget is tight: at high latitudes, usable daylight can drop below six hours. This is working as designed; plan outdoor tasks accordingly.",
  "- Occasional tectonic drift may move your continent a few centimetres per year. This is not expected to affect gameplay within a human lifetime.",
];

const entry = sections.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
