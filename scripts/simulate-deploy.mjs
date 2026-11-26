#!/usr/bin/env node
/**
 * simulate-deploy.mjs
 *
 * Simulates a CI/CD "deploy" pipeline and collects numbers that can be compared between two versions
 * of the project (e.g. the "bad" and the "good" PizzaDash):
 *
 *   clean -> install (npm ci) -> typecheck -> build -> analyze dist/ -> code stats -> npm audit
 *
 * Results are printed as a summary and saved to deploy-report.json in the project root.
 * Uses only Node.js built-ins, so it works before `npm install`.
 *
 * Usage:
 *   node scripts/simulate-deploy.mjs                     full run (removes node_modules + dist first)
 *   node scripts/simulate-deploy.mjs --skip-install      reuse the existing node_modules
 *   node scripts/simulate-deploy.mjs --cold              also clear the npm cache first (slow, affects the global npm cache)
 *   node scripts/simulate-deploy.mjs --no-audit          skip `npm audit` (e.g. when offline)
 *   node scripts/simulate-deploy.mjs --verbose           stream the output of every command
 *   node scripts/simulate-deploy.mjs --compare <report>  after the run, compare with another deploy-report.json
 *   node scripts/simulate-deploy.mjs compare <a> <b>     only compare two existing reports
 *
 * Stop the dev server (npm run dev) before running - on Windows a running server locks files in node_modules.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPORT_FILE = path.join(ROOT, 'deploy-report.json');
const args = process.argv.slice(2);
const hasFlag = (name) => args.includes(name);
const optionValue = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const VERBOSE = hasFlag('--verbose');

// ------------------------------------------------------------------ formatting helpers
const fmtBytes = (b) => {
  if (b == null) return 'n/a';
  if (b < 1024) return `${b} B`;
  if (b < 1024 ** 2) return `${(b / 1024).toFixed(1)} kB`;
  if (b < 1024 ** 3) return `${(b / 1024 ** 2).toFixed(2)} MB`;
  return `${(b / 1024 ** 3).toFixed(2)} GB`;
};
const fmtSec = (s) => (s == null ? 'n/a' : s < 60 ? `${s.toFixed(1)} s` : `${Math.floor(s / 60)} min ${Math.round(s % 60)} s`);
const fmtNum = (n) => (n == null ? 'n/a' : n.toLocaleString('en-US'));
const pad = (s, n) => String(s).padEnd(n);
const padL = (s, n) => String(s).padStart(n);
const line = (ch = '-', n = 78) => ch.repeat(n);

function step(title) {
  console.log(`\n${line('=')}\n>> ${title}\n${line('=')}`);
}

function run(cmd, { silent = false } = {}) {
  return new Promise((resolve) => {
    const start = performance.now();
    const child = spawn(cmd, { cwd: ROOT, shell: true, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1', CI: 'true' } });
    let output = '';
    const onData = (d) => {
      output += d;
      if (VERBOSE) process.stdout.write(d);
    };
    child.stdout.on('data', onData);
    child.stderr.on('data', onData);
    child.on('close', (code) => {
      const seconds = (performance.now() - start) / 1000;
      if (code !== 0 && !VERBOSE && !silent) {
        console.log(output.split('\n').slice(-40).join('\n'));
      }
      resolve({ code, output, seconds });
    });
  });
}

function walk(dir, onFile) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, onFile);
    else if (entry.isFile()) onFile(full);
  }
}

function dirStats(dir) {
  let bytes = 0;
  let files = 0;
  walk(dir, (f) => {
    files++;
    try {
      bytes += fs.statSync(f).size;
    } catch {
      /* broken symlink etc. */
    }
  });
  return { bytes, files };
}

function removeDir(dir) {
  try {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
    return true;
  } catch (e) {
    console.log(`   ! Could not remove ${path.relative(ROOT, dir)}: ${e.code}. Is the dev server still running?`);
    return false;
  }
}

// ------------------------------------------------------------------ pipeline steps
async function environment() {
  const npm = await run('npm -v', { silent: true });
  const git = await run('git rev-parse --short HEAD', { silent: true });
  return {
    node: process.version,
    npm: npm.output.trim(),
    os: `${os.type()} ${os.release()} (${os.arch()})`,
    cpu: `${os.cpus()[0]?.model?.trim()} x${os.cpus().length}`,
    ramGb: Math.round(os.totalmem() / 1024 ** 3),
    gitCommit: git.code === 0 ? git.output.trim() : null,
  };
}

async function install() {
  const hasLock = fs.existsSync(path.join(ROOT, 'package-lock.json'));
  const cmd = hasLock ? 'npm ci --no-audit --no-fund' : 'npm install --no-audit --no-fund';
  console.log(`   $ ${cmd}`);
  const r = await run(cmd);
  const added = r.output.match(/added (\d+) packages?/);
  const deprecated = new Set((r.output.match(/npm warn deprecated ([^:\s]+)/gi) || []).map((m) => m.toLowerCase()));
  const peerWarnings = (r.output.match(/ERESOLVE|peer dep|overriding peer dependency/gi) || []).length;
  return { ok: r.code === 0, seconds: r.seconds, command: cmd, addedPackages: added ? Number(added[1]) : null, deprecatedWarnings: deprecated.size, deprecatedPackages: [...deprecated].map((d) => d.replace(/npm warn deprecated /i, '')), peerWarnings };
}

function dependencyStats(measureSize) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const prod = Object.keys(pkg.dependencies || {}).length;
  const dev = Object.keys(pkg.devDependencies || {}).length;
  let installedPackages = null;
  const lockPath = path.join(ROOT, 'package-lock.json');
  if (fs.existsSync(lockPath)) {
    const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
    installedPackages = Object.keys(lock.packages || {}).filter((k) => k.startsWith('node_modules/')).length;
  }
  let nodeModules = { bytes: null, files: null };
  if (measureSize) {
    console.log('   measuring node_modules size (this can take a moment)...');
    nodeModules = dirStats(path.join(ROOT, 'node_modules'));
  }
  return { direct: prod + dev, prod, dev, installedPackages, nodeModulesBytes: nodeModules.bytes, nodeModulesFiles: nodeModules.files };
}

async function typecheck() {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const cmd = pkg.scripts?.typecheck ? 'npm run typecheck' : 'npx tsc --noEmit';
  console.log(`   $ ${cmd}`);
  const r = await run(cmd);
  const errors = (r.output.match(/error TS\d+/g) || []).length;
  return { ok: r.code === 0, seconds: r.seconds, command: cmd, errors };
}

async function build() {
  console.log('   $ npm run build');
  const r = await run('npm run build');
  const modules = r.output.match(/([\d,]+) modules transformed/);
  return { ok: r.code === 0, seconds: r.seconds, command: 'npm run build', modulesTransformed: modules ? Number(modules[1].replace(/,/g, '')) : null };
}

function analyzeDist() {
  const dist = path.join(ROOT, 'dist');
  if (!fs.existsSync(dist)) return null;
  const files = [];
  walk(dist, (f) => {
    const buf = fs.readFileSync(f);
    const ext = path.extname(f).toLowerCase();
    const compressible = ['.js', '.css', '.html', '.json', '.svg', '.map', '.txt'].includes(ext);
    files.push({
      file: path.relative(dist, f).split(path.sep).join('/'),
      ext,
      bytes: buf.length,
      gzip: compressible ? zlib.gzipSync(buf, { level: 9 }).length : buf.length,
      brotli: compressible && ext !== '.map' ? zlib.brotliCompressSync(buf).length : null,
    });
  });

  const sum = (list, key) => list.reduce((s, f) => s + (f[key] || 0), 0);
  const js = files.filter((f) => f.ext === '.js');
  const css = files.filter((f) => f.ext === '.css');
  const maps = files.filter((f) => f.ext === '.map');
  const largest = [...js].sort((a, b) => b.bytes - a.bytes)[0];

  // JS loaded on the first page view = entry script + modulepreload links in index.html
  let initial = js;
  const indexHtml = path.join(dist, 'index.html');
  if (fs.existsSync(indexHtml)) {
    const html = fs.readFileSync(indexHtml, 'utf8');
    const refs = [...html.matchAll(/(?:src|href)="\/?([^"]+\.js)"/g)].map((m) => m[1]);
    if (refs.length) initial = js.filter((f) => refs.includes(f.file));
  }

  return {
    totalBytes: sum(files, 'bytes'),
    files: files.length,
    jsChunks: js.length,
    jsBytes: sum(js, 'bytes'),
    jsGzip: sum(js, 'gzip'),
    jsBrotli: sum(js, 'brotli'),
    initialJsBytes: sum(initial, 'bytes'),
    initialJsGzip: sum(initial, 'gzip'),
    largestJs: largest ? { file: largest.file, bytes: largest.bytes, gzip: largest.gzip } : null,
    cssFiles: css.length,
    cssBytes: sum(css, 'bytes'),
    cssGzip: sum(css, 'gzip'),
    sourceMaps: maps.length,
    sourceMapBytes: sum(maps, 'bytes'),
    assets: files.filter((f) => f.ext !== '.map').sort((a, b) => b.bytes - a.bytes).slice(0, 15),
  };
}

function codeStats() {
  const src = path.join(ROOT, 'src');
  const byExt = {};
  let files = 0;
  let lines = 0;
  const smells = {
    anyUsages: [/:\s*any\b|\bas any\b|<any>|any\[\]/g, 0],
    tsIgnores: [/@ts-ignore|@ts-nocheck|@ts-expect-error/g, 0],
    consoleLogs: [/console\.log\(/g, 0],
    alerts: [/\balert\(/g, 0],
    dangerouslySetInnerHTML: [/dangerouslySetInnerHTML/g, 0],
    localStorageCalls: [/localStorage\./g, 0],
    hardcodedUrls: [/https?:\/\/localhost[:\d]*/g, 0],
    inlineStyles: [/style=\{\{/g, 0],
    todos: [/\b(TODO|FIXME|HACK)\b/g, 0],
  };
  walk(src, (f) => {
    const ext = path.extname(f).toLowerCase();
    byExt[ext] = (byExt[ext] || 0) + 1;
    files++;
    if (!['.ts', '.tsx', '.js', '.jsx', '.css', '.scss'].includes(ext)) return;
    const text = fs.readFileSync(f, 'utf8');
    lines += text.split('\n').length;
    if (ext === '.css' || ext === '.scss') return;
    for (const key of Object.keys(smells)) {
      smells[key][1] += (text.match(smells[key][0]) || []).length;
    }
  });
  return { files, lines, byExt, smells: Object.fromEntries(Object.entries(smells).map(([k, v]) => [k, v[1]])) };
}

async function audit() {
  console.log('   $ npm audit --json');
  // npm audit exits with code 1 when it finds vulnerabilities, so don't treat that as a failure
  const r = await run('npm audit --json', { silent: true });
  try {
    const json = JSON.parse(r.output.slice(r.output.indexOf('{')));
    const v = json.metadata?.vulnerabilities;
    if (!v) return null;
    return { info: v.info, low: v.low, moderate: v.moderate, high: v.high, critical: v.critical, total: v.total };
  } catch {
    console.log('   ! npm audit failed (offline?) - skipped');
    return null;
  }
}

// ------------------------------------------------------------------ reporting
const METRICS = [
  ['PIPELINE'],
  ['Install time', (r) => r.steps?.install?.seconds, fmtSec],
  ['Typecheck time', (r) => r.steps?.typecheck?.seconds, fmtSec],
  ['Build time', (r) => r.steps?.build?.seconds, fmtSec],
  ['Total pipeline time', (r) => r.totalSeconds, fmtSec],
  ['Typecheck errors', (r) => r.steps?.typecheck?.errors, fmtNum],
  ['DEPENDENCIES'],
  ['Direct dependencies (package.json)', (r) => r.dependencies?.direct, fmtNum],
  ['Installed packages (lockfile)', (r) => r.dependencies?.installedPackages, fmtNum],
  ['node_modules size', (r) => r.dependencies?.nodeModulesBytes, fmtBytes],
  ['node_modules files', (r) => r.dependencies?.nodeModulesFiles, fmtNum],
  ['Deprecated packages (install warnings)', (r) => r.steps?.install?.deprecatedWarnings, fmtNum],
  ['Vulnerabilities (total)', (r) => r.audit?.total, fmtNum],
  ['Vulnerabilities (high + critical)', (r) => (r.audit ? r.audit.high + r.audit.critical : null), fmtNum],
  ['BUNDLE (dist/)'],
  ['Modules transformed', (r) => r.steps?.build?.modulesTransformed, fmtNum],
  ['JS chunks', (r) => r.bundle?.jsChunks, fmtNum],
  ['Total JS (raw)', (r) => r.bundle?.jsBytes, fmtBytes],
  ['Total JS (gzip)', (r) => r.bundle?.jsGzip, fmtBytes],
  ['JS on first load (raw)', (r) => r.bundle?.initialJsBytes, fmtBytes],
  ['JS on first load (gzip)', (r) => r.bundle?.initialJsGzip, fmtBytes],
  ['Largest JS chunk (raw)', (r) => r.bundle?.largestJs?.bytes, fmtBytes],
  ['CSS (raw)', (r) => r.bundle?.cssBytes, fmtBytes],
  ['CSS (gzip)', (r) => r.bundle?.cssGzip, fmtBytes],
  ['Source maps shipped', (r) => r.bundle?.sourceMapBytes, fmtBytes],
  ['dist/ total size', (r) => r.bundle?.totalBytes, fmtBytes],
  ['SOURCE CODE (src/)'],
  ['Files', (r) => r.code?.files, fmtNum],
  ['Lines', (r) => r.code?.lines, fmtNum],
  ['`any` usages', (r) => r.code?.smells?.anyUsages, fmtNum],
  ['@ts-ignore / @ts-nocheck', (r) => r.code?.smells?.tsIgnores, fmtNum],
  ['console.log calls', (r) => r.code?.smells?.consoleLogs, fmtNum],
  ['alert() calls', (r) => r.code?.smells?.alerts, fmtNum],
  ['dangerouslySetInnerHTML', (r) => r.code?.smells?.dangerouslySetInnerHTML, fmtNum],
  ['localStorage calls', (r) => r.code?.smells?.localStorageCalls, fmtNum],
  ['Hardcoded localhost URLs', (r) => r.code?.smells?.hardcodedUrls, fmtNum],
  ['Inline style={{...}}', (r) => r.code?.smells?.inlineStyles, fmtNum],
];

function printSummary(report) {
  console.log(`\n${line('#')}\n  SIMULATED DEPLOY REPORT - ${report.project}  (${report.generatedAt})\n${line('#')}`);
  const status = Object.entries(report.steps)
    .filter(([, s]) => s && 'ok' in s)
    .map(([k, s]) => `${k}: ${s.ok ? 'OK' : 'FAILED'}`)
    .join('  |  ');
  console.log(`  ${status}\n`);
  for (const [label, get, fmt] of METRICS) {
    if (!get) {
      console.log(`\n  ${label}`);
      continue;
    }
    console.log(`    ${pad(label, 42)} ${padL(fmt(get(report)), 16)}`);
  }
  if (report.bundle?.assets?.length) {
    console.log('\n  LARGEST FILES IN dist/');
    for (const a of report.bundle.assets.slice(0, 8)) {
      console.log(`    ${pad(a.file, 52)} ${padL(fmtBytes(a.bytes), 10)}  gzip ${padL(fmtBytes(a.gzip), 9)}`);
    }
  }
  console.log(`\n  Saved to ${path.relative(process.cwd(), REPORT_FILE) || REPORT_FILE}`);
}

function printComparison(a, b) {
  const w = [40, 15, 15, 12];
  console.log(`\n${line('#', 90)}\n  COMPARISON\n${line('#', 90)}`);
  console.log(`  A = ${a.project} (${a.generatedAt})`);
  console.log(`  B = ${b.project} (${b.generatedAt})\n`);
  console.log(`  ${pad('Metric', w[0])}${padL('A', w[1])}${padL('B', w[2])}${padL('B vs A', w[3])}`);
  console.log(`  ${line('-', w.reduce((s, x) => s + x, 0))}`);
  for (const [label, get, fmt] of METRICS) {
    if (!get) {
      console.log(`  ${label}`);
      continue;
    }
    const va = get(a);
    const vb = get(b);
    let change = '';
    if (typeof va === 'number' && typeof vb === 'number') {
      if (va === 0 && vb === 0) change = '=';
      else if (va === 0) change = 'new';
      else {
        const pct = ((vb - va) / va) * 100;
        change = `${pct > 0 ? '+' : ''}${pct.toFixed(0)}%`;
      }
    }
    console.log(`    ${pad(label, w[0] - 2)}${padL(fmt(va), w[1])}${padL(fmt(vb), w[2])}${padL(change, w[3])}`);
  }
  console.log(`\n  "B vs A" = how B differs from A (negative = smaller / faster / fewer).`);
}

function loadReport(file) {
  const full = path.resolve(process.cwd(), file);
  if (!fs.existsSync(full)) {
    console.error(`Report not found: ${full}`);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

// ------------------------------------------------------------------ main
async function main() {
  if (args[0] === 'compare') {
    if (!args[1] || !args[2]) {
      console.error('Usage: node scripts/simulate-deploy.mjs compare <reportA.json> <reportB.json>');
      process.exit(1);
    }
    printComparison(loadReport(args[1]), loadReport(args[2]));
    return;
  }

  const pipelineStart = performance.now();
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const report = {
    project: path.basename(ROOT),
    packageName: pkg.name,
    packageVersion: pkg.version,
    generatedAt: new Date().toISOString(),
    environment: null,
    steps: {},
    dependencies: null,
    bundle: null,
    code: null,
    audit: null,
  };

  step('0/6  Environment');
  report.environment = await environment();
  console.log(`   node ${report.environment.node} | npm ${report.environment.npm} | ${report.environment.os}`);
  console.log(`   ${report.environment.cpu} | ${report.environment.ramGb} GB RAM`);

  step('1/6  Clean');
  const cleanStart = performance.now();
  removeDir(path.join(ROOT, 'dist'));
  if (!hasFlag('--skip-install')) removeDir(path.join(ROOT, 'node_modules'));
  if (hasFlag('--cold')) {
    console.log('   $ npm cache clean --force');
    await run('npm cache clean --force');
  }
  report.steps.clean = { seconds: (performance.now() - cleanStart) / 1000 };
  console.log(`   done in ${fmtSec(report.steps.clean.seconds)}`);

  step('2/6  Install dependencies');
  if (hasFlag('--skip-install')) {
    console.log('   skipped (--skip-install)');
    report.steps.install = null;
  } else {
    report.steps.install = await install();
    console.log(`   ${report.steps.install.ok ? 'OK' : 'FAILED'} in ${fmtSec(report.steps.install.seconds)} - ${fmtNum(report.steps.install.addedPackages)} packages, ${report.steps.install.deprecatedWarnings} deprecated`);
  }
  report.dependencies = dependencyStats(!hasFlag('--no-size'));
  console.log(`   ${report.dependencies.direct} direct deps -> ${fmtNum(report.dependencies.installedPackages)} installed packages, node_modules ${fmtBytes(report.dependencies.nodeModulesBytes)}`);

  step('3/6  Typecheck');
  report.steps.typecheck = await typecheck();
  console.log(`   ${report.steps.typecheck.ok ? 'OK' : 'FAILED'} in ${fmtSec(report.steps.typecheck.seconds)} - ${report.steps.typecheck.errors} errors`);

  step('4/6  Build');
  report.steps.build = await build();
  console.log(`   ${report.steps.build.ok ? 'OK' : 'FAILED'} in ${fmtSec(report.steps.build.seconds)}`);

  step('5/6  Analyze bundle & source code');
  report.bundle = analyzeDist();
  report.code = codeStats();
  if (report.bundle) {
    console.log(`   ${report.bundle.jsChunks} JS chunk(s), ${fmtBytes(report.bundle.jsBytes)} JS (${fmtBytes(report.bundle.jsGzip)} gzip), first load ${fmtBytes(report.bundle.initialJsGzip)} gzip`);
  } else {
    console.log('   dist/ not found - build failed?');
  }
  console.log(`   src/: ${report.code.files} files, ${fmtNum(report.code.lines)} lines`);

  step('6/6  Security audit');
  if (hasFlag('--no-audit')) console.log('   skipped (--no-audit)');
  else report.audit = await audit();
  if (report.audit) console.log(`   ${report.audit.total} vulnerabilities (${report.audit.critical} critical, ${report.audit.high} high, ${report.audit.moderate} moderate, ${report.audit.low} low)`);

  report.totalSeconds = (performance.now() - pipelineStart) / 1000;
  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2));
  printSummary(report);

  const compareWith = optionValue('--compare');
  if (compareWith) printComparison(report, loadReport(compareWith));

  const failed = ['install', 'typecheck', 'build'].some((k) => report.steps[k] && !report.steps[k].ok);
  if (failed) {
    console.log('\n  DEPLOY FAILED - see the output above.');
    process.exit(1);
  }
  console.log('\n  DEPLOY SIMULATION SUCCEEDED');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
