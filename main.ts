import { mkdirSync as mkDir, writeFileSync as putText } from "node:fs";
const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const headlineText = "Satoshi Finally Moves Coins; Spends Them on Rent";
mkDir(outFolder, { recursive: true });
putText(`${outFolder}/entry.txt`, headlineText + "\n");
