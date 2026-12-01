// Starts the Next.js CLI from the project's real path casing.
//
// On Windows, VS Code terminals often open in "c:\..." (lowercase drive letter)
// while the real path is "C:\...". Next.js 13 then loads its modules twice
// (once per casing), which breaks `next dev` (HTTP 500, "useContext of null")
// and `next build` (SWC native binding assertion crash).
// Usage: node scripts/next.js <dev|build|start|export> [...args]
const fs = require("fs");
const path = require("path");

const root = fs.realpathSync.native(path.resolve(__dirname, ".."));
process.chdir(root);
require(path.join(root, "node_modules", "next", "dist", "bin", "next"));
