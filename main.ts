const lastHeadline: string = "Bitcoin Hits Zero; Diamond Hands Finally Open, Find Nothing Inside";
const { mkdirSync: makeDir, writeFileSync: writeOut } = await import("node:fs"); const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; makeDir(outDir, { recursive: true }); writeOut(outDir + "/entry.txt", lastHeadline, "utf8");
