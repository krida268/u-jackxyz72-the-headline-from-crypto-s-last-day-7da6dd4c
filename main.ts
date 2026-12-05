import { mkdirSync as mkDirHead, writeFileSync as wrHead } from "node:fs";
const outDirHead = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const headlineText = "Bitcoin's Final Obituary Written by the Same Man Who Wrote the Previous 471";
mkDirHead(outDirHead, { recursive: true });
wrHead(`${outDirHead}/entry.txt`, headlineText);
