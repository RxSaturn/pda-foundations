import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { join, relative, extname, resolve } from "node:path";
import { homedir } from "node:os";

const ROOT = process.cwd();
const OUT_DIR = resolve(homedir(), "Desktop", "PDA", "atelier-vault");
const OUT_FILE = join(OUT_DIR, "REPO_SNAPSHOT_UTF8.txt");

const IGNORED_DIRS = new Set([".git", "node_modules", "dist", "coverage", ".venv", "__pycache__", ".godot", ".ruff_cache", ".vscode"]);
const SKIP_FILES = new Set(["bun.lock", "package-lock.json", "uv.lock", "desktop.ini", "Desktop.ini", "Thumbs.db"]);
const BINARY_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".ogg", ".wav", ".mp3", ".mp4", ".pdf", ".onnx", ".pt"]);

const LANG_MAP: Record<string, string> = {
  ".ts": "typescript", ".tsx": "tsx", ".js": "javascript", ".json": "json",
  ".md": "markdown", ".yml": "yaml", ".yaml": "yaml", ".py": "python",
  ".sql": "sql", ".gd": "gdscript", ".gdshader": "glsl", ".svg": "xml", ".html": "html"
};

const collected: string[] = [];
function collect(dir: string): void {
  const entries = readdirSync(dir).sort((a, b) => a.localeCompare(b));
  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) { collect(full); continue; }
    if (SKIP_FILES.has(entry)) continue;
    if (BINARY_EXTS.has(extname(entry).toLowerCase())) continue;
    collected.push(full);
  }
}

collect(ROOT);
mkdirSync(OUT_DIR, { recursive: true });

const FENCE = String.fromCharCode(96).repeat(4);
const outLines: string[] = [
  "# PDA FOUNDATIONS - FULL TYPED REPOSITORY SNAPSHOT (UTF-8)",
  `Generated: ${new Date().toISOString()}`,
  `Root: ${ROOT}`,
  `Total Text/Code Files: ${collected.length}`,
  "================================================================================",
  ""
];

console.log("\n[REPO SNAPSHOT] Verificando e exportando arquivos em UTF-8:\n");
for (const full of collected) {
  const rel = relative(ROOT, full).split("\\").join("/");
  const ext = extname(full).toLowerCase();
  const lang = LANG_MAP[ext] ?? "text";
  const raw = readFileSync(full);
  const text = raw.toString("utf8").split("\r\n").join("\n");
  const lineCount = text.split("\n").length;
  const utf8Ok = !text.includes("\uFFFD");
  const status = utf8Ok ? "OK" : "ERR-UTF8";
  console.log(`  [${status}] ${rel.padEnd(48)} | ${lang.padEnd(10)} | ${String(lineCount).padStart(4)} linhas | ${raw.length} B`);
  outLines.push(`### FILE: ${rel} [type=${lang}, lines=${lineCount}, bytes=${raw.length}, utf8=${status}]`);
  outLines.push(FENCE + lang);
  outLines.push(text.trimEnd());
  outLines.push(FENCE);
  outLines.push("");
}

writeFileSync(OUT_FILE, outLines.join("\n"), "utf8");
console.log(`\n[DUMP COMPLETE] ${collected.length} arquivos consolidados com sucesso em:`);
console.log(`  -> ${OUT_FILE}\n`);
