#!/usr/bin/env node
/**
 * Read-only JS/TS/Vanilla codebase structure scanner & audit helper for DirFlow Audit.
 * Zero external dependencies — uses only node:fs and node:path.
 */
import fs from 'node:fs';
import path from 'node:path';

const IGNORED_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.next',
  '.nuxt',
  '.svelte-kit',
  '.astro',
  '.output',
  '.turbo',
  '.cache',
  '.vercel',
  '.netlify',
  'coverage',
  'out',
  '__pycache__',
  '.venv',
  'venv',
  'target',
]);

const JS_TS_EXTS = new Set([
  '.js',
  '.mjs',
  '.cjs',
  '.ts',
  '.mts',
  '.cts',
  '.jsx',
  '.tsx',
  '.astro',
  '.vue',
  '.svelte',
]);

const NON_JS_MARKERS = [
  'pyproject.toml',
  'requirements.txt',
  'go.mod',
  'Cargo.toml',
  'pom.xml',
  'build.gradle',
  'build.gradle.kts',
  'Gemfile',
  'composer.json',
];

const ARCH_DIR_HINTS = [
  'features',
  'modules',
  'components',
  'pages',
  'app',
  'routes',
  'views',
  'layouts',
  'widgets',
  'entities',
  'shared',
  'atoms',
  'molecules',
  'organisms',
  'templates',
  'controllers',
  'services',
  'repositories',
  'models',
  'middlewares',
  'middleware',
  'plugins',
  'hooks',
  'composables',
  'stores',
  'lib',
  'utils',
  'helpers',
  'types',
  'schemas',
  'dto',
  'content',
  'server',
  'api',
  'apps',
  'packages',
  '__tests__',
];

const DUPLICATE_FOLDER_PAIRS = [
  ['utils', 'helpers'],
  ['middleware', 'middlewares'],
  ['schema', 'schemas'],
  ['service', 'services'],
  ['controller', 'controllers'],
  ['model', 'models'],
  ['type', 'types'],
  ['test', 'tests'],
  ['hook', 'hooks'],
  ['store', 'stores'],
];

const ENTRY_POINT_PATTERNS = [
  /^index\.html$/,
  /^src\/main\.(js|ts|jsx|tsx)$/,
  /^src\/index\.(js|ts|jsx|tsx|mjs|cjs)$/,
  /^src\/app\.(js|ts|jsx|tsx)$/,
  /^src\/App\.(js|ts|jsx|tsx)$/,
  /^src\/app\.module\.ts$/,
  /^(src\/)?app\/layout\.(js|ts|jsx|tsx)$/,
  /^(src\/)?pages\/_app\.(js|ts|jsx|tsx)$/,
  /^(src\/)?pages\/index\.(js|ts|jsx|tsx|astro|vue)$/,
  /^src\/content\.config\.ts$/,
  /^src\/content\/config\.ts$/,
  /^src\/routes\/\+layout\.svelte$/,
];

function safeReadJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function safeReadJsonc(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const stripped = raw
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|[^:\\])\/\/.*$/gm, '$1')
      .replace(/,\s*([}\]])/g, '$1');
    return JSON.parse(stripped);
  } catch {
    return null;
  }
}

function exists(targetPath) {
  try {
    fs.accessSync(targetPath);
    return true;
  } catch {
    return false;
  }
}

function listDirSafe(dirPath) {
  try {
    return fs.readdirSync(dirPath, { withFileTypes: true });
  } catch {
    return [];
  }
}

function scanTree(rootDir, maxDepth = 5) {
  const treeLines = [];
  const dirHintsFound = new Set();
  const folderDirectCounts = new Map();
  const entryPoints = [];
  const sampleNames = [];
  let sourceFileCount = 0;
  let tsCount = 0;
  let jsCount = 0;
  let barrelCount = 0;
  let colocatedTests = 0;
  let testDirsFound = 0;
  let testFileCount = 0;

  function walk(currentDir, depth, prefix) {
    const entries = listDirSafe(currentDir)
      .filter((entry) => !IGNORED_DIRS.has(entry.name))
      .sort((a, b) => {
        if (a.isDirectory() !== b.isDirectory()) return a.isDirectory() ? -1 : 1;
        return a.name.localeCompare(b.name);
      });

    let directFiles = 0;
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');

      if (entry.isDirectory()) {
        if (ARCH_DIR_HINTS.includes(entry.name)) dirHintsFound.add(entry.name);
        if (['__tests__', 'tests', 'test'].includes(entry.name)) testDirsFound += 1;
        if (depth <= maxDepth && treeLines.length < 220) {
          treeLines.push(`${prefix}${entry.name}/`);
        }
        if (depth < 8) {
          walk(fullPath, depth + 1, `${prefix}  `);
        }
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (ENTRY_POINT_PATTERNS.some((re) => re.test(relPath))) {
          entryPoints.push(relPath);
        }

        if (JS_TS_EXTS.has(ext)) {
          const isConfig = /\.config\.(js|ts|mjs|cjs|mts|cts)$/.test(entry.name);
          const isTest = /\.(test|spec)\.(js|ts|jsx|tsx|mjs|cjs)$/.test(entry.name);

          if (!isConfig) {
            directFiles += 1;
            sourceFileCount += 1;
            if (['.ts', '.mts', '.cts', '.tsx'].includes(ext)) tsCount += 1;
            else if (['.js', '.mjs', '.cjs', '.jsx'].includes(ext)) jsCount += 1;
            if (sampleNames.length < 100 && !/^index\./.test(entry.name) && !isTest) {
              sampleNames.push(entry.name);
            }
          }

          if (isTest) {
            testFileCount += 1;
            if (!relPath.includes('__tests__/') && !/^tests?\//.test(relPath)) {
              colocatedTests += 1;
            }
          }

          if (
            /^index\.(js|ts|jsx|tsx|mjs|cjs)$/.test(entry.name) &&
            !/(^|\/)(pages|routes|app)\//.test(relPath)
          ) {
            try {
              const content = fs.readFileSync(fullPath, 'utf8');
              if (/\bexport\s*(\*|(\btype\s*)?\{)/.test(content)) barrelCount += 1;
            } catch {
              // ignore unreadable files
            }
          }
        }

        if (depth <= maxDepth && treeLines.length < 220) {
          treeLines.push(`${prefix}${entry.name}`);
        }
      }
    }

    if (directFiles > 0) {
      const relDir = path.relative(rootDir, currentDir).replace(/\\/g, '/') || '.';
      folderDirectCounts.set(relDir, directFiles);
    }
  }

  walk(rootDir, 1, '');

  const largestFolders = Array.from(folderDirectCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([folder, files]) => ({ folder, directSourceFiles: files }));

  return {
    treeLines,
    dirHintsFound: Array.from(dirHintsFound).sort(),
    largestFolders,
    entryPoints: entryPoints.sort(),
    sampleNames,
    sourceFileCount,
    tsCount,
    jsCount,
    barrelCount,
    colocatedTests,
    testDirsFound,
    testFileCount,
  };
}

function detectNamingStyles(fileNames) {
  const counts = { kebabCase: 0, pascalCase: 0, camelCase: 0, snakeCase: 0, dotSuffix: 0 };
  for (const name of fileNames) {
    const parts = name.split('.');
    const base = parts[0].replace(/^\+/, '');
    if (parts.length >= 3) counts.dotSuffix += 1;
    if (!base || base.startsWith('_') || base.startsWith('[')) continue;
    if (/^[a-z0-9]+(-[a-z0-9]+)+$/.test(base)) counts.kebabCase += 1;
    else if (/^[A-Z][a-zA-Z0-9]*$/.test(base)) counts.pascalCase += 1;
    else if (/^[a-z][a-zA-Z0-9]*$/.test(base)) counts.camelCase += 1;
    else if (/^[a-z0-9]+(_[a-z0-9]+)+$/.test(base)) counts.snakeCase += 1;
  }
  return counts;
}

function detectFrameworks(rootDir, pkg) {
  const deps = { ...(pkg?.dependencies ?? {}), ...(pkg?.devDependencies ?? {}) };
  const frameworks = [];
  const has = (name) => Boolean(deps[name]);

  if (has('next')) {
    const hasApp = exists(path.join(rootDir, 'app')) || exists(path.join(rootDir, 'src/app'));
    const hasPages = exists(path.join(rootDir, 'pages')) || exists(path.join(rootDir, 'src/pages'));
    if (hasApp && hasPages) frameworks.push('Next.js (Hybrid: App + Pages Router)');
    else if (hasApp) frameworks.push('Next.js (App Router)');
    else if (hasPages) frameworks.push('Next.js (Pages Router)');
    else frameworks.push('Next.js');
  }
  if (has('astro')) frameworks.push('Astro');
  if (has('@nestjs/core')) frameworks.push('NestJS');
  if (has('express')) frameworks.push('Express');
  if (has('fastify')) frameworks.push('Fastify');
  if (has('hono')) frameworks.push('Hono');
  if (has('nuxt')) frameworks.push('Nuxt');
  if (has('@sveltejs/kit')) frameworks.push('SvelteKit');
  if (has('react') && has('vite')) frameworks.push('React + Vite');
  else if (has('react') && !has('next')) frameworks.push('React');
  if (has('vue') && !has('nuxt')) frameworks.push(has('vite') ? 'Vue + Vite' : 'Vue');
  if (has('svelte') && !has('@sveltejs/kit')) frameworks.push('Svelte');
  if (frameworks.length === 0 && (has('vite') || exists(path.join(rootDir, 'index.html')))) {
    frameworks.push('Vanilla JS/TS');
  }
  return frameworks;
}

function detectWorkspaces(rootDir, pkg) {
  const signals = [];
  if (pkg?.workspaces) signals.push('package.json workspaces');
  if (exists(path.join(rootDir, 'pnpm-workspace.yaml'))) signals.push('pnpm-workspace.yaml');
  if (exists(path.join(rootDir, 'turbo.json'))) signals.push('turbo.json');
  if (exists(path.join(rootDir, 'nx.json'))) signals.push('nx.json');
  if (exists(path.join(rootDir, 'lerna.json'))) signals.push('lerna.json');
  return signals;
}

function getPathAliases(rootDir) {
  for (const fileName of ['tsconfig.json', 'jsconfig.json']) {
    const configPath = path.join(rootDir, fileName);
    if (!exists(configPath)) continue;
    const cfg = safeReadJsonc(configPath);
    if (cfg?.compilerOptions?.paths) {
      return {
        config: fileName,
        baseUrl: cfg.compilerOptions.baseUrl ?? null,
        moduleResolution: cfg.compilerOptions.moduleResolution ?? null,
        paths: cfg.compilerOptions.paths,
      };
    }
  }
  return null;
}

function detectSignals(dirHints, naming, frameworks, largestFolders) {
  const signals = [];
  const hintSet = new Set(dirHints);

  for (const [a, b] of DUPLICATE_FOLDER_PAIRS) {
    if (hintSet.has(a) && hintSet.has(b)) {
      signals.push(`Duplicate-purpose folders detected: '${a}/' and '${b}/'`);
    }
  }
  if (frameworks.some((f) => f.includes('Hybrid'))) {
    signals.push('Hybrid Next.js routing detected (both app/ and pages/ exist)');
  }
  if (hintSet.has('features') && (hintSet.has('services') || hintSet.has('controllers'))) {
    signals.push("Mixed structure hint: 'features/' coexists with top-level 'services/' or 'controllers/'");
  }
  if (naming.kebabCase >= 3 && naming.pascalCase >= 3) {
    signals.push('Mixed filename casing (significant kebab-case and PascalCase — verify if split by role, e.g., components vs utils)');
  }
  for (const item of largestFolders) {
    if (item.directSourceFiles >= 15) {
      signals.push(`Large flat folder: '${item.folder}' has ${item.directSourceFiles} direct source files`);
    }
  }
  return signals;
}

function estimateScale(sourceFileCount, workspaces) {
  if (workspaces.length > 0 || sourceFileCount > 80) return 'large';
  if (sourceFileCount > 20) return 'medium';
  if (sourceFileCount === 0) return 'empty-or-non-js';
  return 'small';
}

function main() {
  const targetArg = process.argv[2] ?? '.';
  const depthArgIdx = process.argv.indexOf('--depth');
  const maxDepth =
    depthArgIdx !== -1 && process.argv[depthArgIdx + 1]
      ? Math.max(1, Math.min(8, Number.parseInt(process.argv[depthArgIdx + 1], 10) || 5))
      : 5;

  const rootDir = path.resolve(process.cwd(), targetArg);
  if (!exists(rootDir)) {
    console.error(`Directory not found: ${rootDir}`);
    process.exit(1);
  }

  const pkg = safeReadJson(path.join(rootDir, 'package.json'));
  const nonJsFound = NON_JS_MARKERS.filter((m) => exists(path.join(rootDir, m)));
  const scan = scanTree(rootDir, maxDepth);
  const frameworks = detectFrameworks(rootDir, pkg);
  const workspaces = detectWorkspaces(rootDir, pkg);
  const aliases = getPathAliases(rootDir);
  const naming = detectNamingStyles(scan.sampleNames);
  const hasTsConfig = exists(path.join(rootDir, 'tsconfig.json'));

  const language =
    scan.sourceFileCount === 0 && !pkg
      ? nonJsFound.length > 0
        ? 'non-js-ts'
        : 'empty-or-unknown'
      : hasTsConfig || scan.tsCount > scan.jsCount
        ? scan.jsCount > 0
          ? 'mixed-mostly-ts'
          : 'typescript'
        : scan.tsCount > 0
          ? 'mixed-mostly-js'
          : 'javascript';

  const result = {
    root: rootDir,
    projectName: pkg?.name ?? path.basename(rootDir),
    language,
    moduleType: pkg?.type === 'module' ? 'esm' : pkg ? 'commonjs-or-default' : 'unknown',
    scale: estimateScale(scan.sourceFileCount, workspaces),
    metrics: {
      sourceFileCount: scan.sourceFileCount,
      tsFiles: scan.tsCount,
      jsFiles: scan.jsCount,
      barrelFiles: scan.barrelCount,
      testFiles: scan.testFileCount,
      colocatedTestFiles: scan.colocatedTests,
      testDirectories: scan.testDirsFound,
      hasSrcDir: exists(path.join(rootDir, 'src')),
    },
    frameworks,
    workspaces,
    nonJsMarkers: nonJsFound,
    entryPoints: scan.entryPoints,
    architectureHints: scan.dirHintsFound,
    aliases,
    namingCounts: naming,
    largestFolders: scan.largestFolders,
    consistencySignals: detectSignals(scan.dirHintsFound, naming, frameworks, scan.largestFolders),
    tree: scan.treeLines,
  };

  console.log(JSON.stringify(result, null, 2));
}

main();
