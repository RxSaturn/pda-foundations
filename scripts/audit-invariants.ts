import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";

const ROOT = process.cwd();
const IGNORED_DIRS = new Set([".git", "node_modules", "dist", "coverage", ".venv", "__pycache__", ".godot", ".ruff_cache"]);
const TEXT_EXTS = new Set([".md", ".ts", ".tsx", ".js", ".json", ".py", ".sql", ".gd", ".gdshader", ".svg", ".yml", ".yaml"]);
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB gate contra pesos/PDFs acidentais no Git

const SLO_LIMITS: Record<string, number> = {
  "AGENTS.md": 115,
  "docs/STATE.md": 65,
};

const violations: string[] = [];
let scannedFiles = 0;

function walk(dir: string): void {
  for (const entry of readdirSync(dir)) {
    if (IGNORED_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const rel = relative(ROOT, full).replace(/\\/g, "/");
    const st = statSync(full);

    if (st.isDirectory()) {
      walk(full);
      continue;
    }

    scannedFiles++;
    if (st.size > MAX_FILE_BYTES) {
      violations.push(`[SIZE-GATE] ${rel} excede 2 MB (${(st.size / 1024 / 1024).toFixed(2)} MB). Manter binarios pesados fora do Git.`);
      continue;
    }
    if (entry === ".env" || entry.endsWith(".pt") || entry.endsWith(".onnx") || entry.endsWith(".pdf")) {
      violations.push(`[ARTIFACT-LEAK] ${rel} nao deve ser versionado no repositorio publico.`);
      continue;
    }

    const ext = extname(entry).toLowerCase();
    if (!TEXT_EXTS.has(ext)) continue;

    const raw = readFileSync(full);
    if (raw.length >= 3 && raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf) {
      violations.push(`[UTF8-BOM] ${rel} contem UTF-8 BOM. Salvar como UTF-8 puro.`);
    }

    const text = raw.toString("utf8");
    if (text.includes("\uFFFD")) {
      violations.push(`[UTF8-CORRUPT] ${rel} contem caractere de substituicao invalido (U+FFFD).`);
    }
    if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(text)) {
      violations.push(`[SECRET-LEAK] ${rel} aparenta conter chave privada!`);
    }

    const lines = text.replace(/\r\n/g, "\n").split("\n");
    const sloMax = SLO_LIMITS[rel];
    if (sloMax !== undefined && lines.length > sloMax) {
      violations.push(`[SLO-BLOAT] ${rel} tem ${lines.length} linhas (teto SLO: ${sloMax}). Executar Memory Compaction.`);
    }

    // Regras Markdown (.md)
    if (ext === ".md") {
      const cleanMd = rel === "AGENTS.md" ? text.replace("(`\u2014` ou `\u2013`)", "") : text;
      if (/[\u2014\u2013]/.test(cleanMd)) {
        violations.push(`[STYLE-DASH] ${rel} contem travessao ornamental proibido (em-dash / en-dash).`);
      }
    }

    // Regras TypeScript (.ts / .tsx) - Fases 1, 2 e 3
    if ((ext === ".ts" || ext === ".tsx") && rel !== "scripts/audit-invariants.ts") {
      lines.forEach((line, idx) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;
        if (/(:\s+any\b|\bas\s+any\b|<any>)/.test(trimmed)) {
          violations.push(`[TS-ANY] ${rel}:${idx + 1} usa tipo proibido "any".`);
        }
        if (rel.includes("/src/") && /\bexport\s+declare\s+function\b/.test(trimmed)) {
          violations.push(`[TS-STUB] ${rel}:${idx + 1} usa "export declare function" em src/. Usar funcao real com throw TODO.`);
        }
        if (/\bwaitForTimeout\s*\(/.test(trimmed)) {
          violations.push(`[QA-FLAKY] ${rel}:${idx + 1} usa waitForTimeout fixo proibido.`);
        }
      });

      if (rel.includes("/tests/") && text.includes("fc.assert(")) {
        const totalAsserts = (text.match(/\bfc\.assert\s*\(/g) ?? []).length;
        const awaitedAsserts = (text.match(/\b(await|return)\s+fc\.assert\s*\(/g) ?? []).length;
        if (awaitedAsserts < totalAsserts) {
          violations.push(`[FC-01] ${rel} possui fc.assert() sem await/return (${awaitedAsserts}/${totalAsserts}). Risco de falso positivo!`);
        }
      }
    }

    // Regras Python (.py) - Fases 1 (CP-05), 2 e 4
    if (ext === ".py" && /\bmp\.solutions\b/.test(text)) {
      violations.push(`[PY-LEGACY] ${rel} usa mp.solutions depreciado. Usar MediaPipe Tasks API.`);
    }
  }
}

// Checagem de lockfiles nos submodulos ativos
if (existsSync(join(ROOT, "01-math-and-ts/package.json")) && !existsSync(join(ROOT, "01-math-and-ts/bun.lock"))) {
  violations.push("[LOCK-DRIFT] 01-math-and-ts/bun.lock ausente.");
}

walk(ROOT);

if (violations.length > 0) {
  console.error(`\n[AUDIT FAILED] ${violations.length} violacao(oes) encontrada(s) em ${scannedFiles} arquivos:\n`);
  for (const v of violations) console.error("  - " + v);
  process.exit(1);
}

console.log(`[AUDIT PASS] ${scannedFiles} arquivos verificados | UTF-8, SLOs, Tipos Estritos e Invariantes 100% integros.`);
