#!/usr/bin/env node
/**
 * Read-only JS/TS/Vanilla codebase structure inspector for DirFlow.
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

function safeReadJson(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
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

function findFilesByPattern(rootDir, maxDepth = 6) {
  const treeLines = [];
  const dirHintsFound = new Set();
  const sampleNames = [];
  let jsTsCount = 0;
  let tsCount = 0;
  let jsCount = 0;
  let barrelCount = 0;
  let colocatedTests = 0;
  let testsDirCount = 0;

  function walk(currentDir, depth, prefix) {
    const entries = listDirSafe(currentDir)
      .filter((entry) => !IGNORED_DIRS.has(entry.name))
      .sort((a, b) => {
        if (a.isDirectory() !== b.isDirectory()) return a.isDirectory() ? -1 : 1;
        return a.name.localeCompare(b.name);
      });

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');

      if (entry.isDirectory()) {
        if (ARCH_DIR_HINTS.includes(entry.name)) {
          dirHintsFound.add(entry.name);
        }
        if (entry.name === '__tests__' || entry.name === 'tests' || entry.name === 'test') {
          testsDirCount += 1;
        }
        if (depth <= maxDepth && treeLines.length < 180) {
          treeLines.push(`${prefix}${entry.name}/`);
        }
        if (depth < maxDepth) {
          walk(fullPath, depth + 1, `${prefix}  `);
        }
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (JS_TS_EXTS.has(ext)) {
          if (!/\.config\.(js|ts|mjs|cjs|mts|cts)$/.test(entry.name)) {
            jsTsCount += 1;
            if (['.ts', '.mts', '.cts', '.tsx'].includes(ext)) tsCount += 1;
            else if (['.js', '.mjs', '.cjs', '.jsx'].includes(ext)) jsCount += 1;

            if (sampleNames.length < 60 && !/^index\./.test(entry.name)) {
              sampleNames.push(entry.name);
            }
          }

          if (
            /^index\.(js|ts|jsx|tsx|mjs|cjs)$/.test(entry.name) &&
            !/(^|\/)(pages|routes|app)\//.test(relPath)
          ) {
            try {
              const content = fs.readFileSync(fullPath, 'utf8');
              if (/\bexport\s*(\*|(\btype\s*)?\{)/.test(content)) {
                barrelCount += 1;
              }
            } catch {
              // ignore unreadable files
            }
          }
          if (/\.(test|spec)\.(js|ts|jsx|tsx|mjs|cjs)$/.test(entry.name)) {
            if (relPath.includes('__tests__/') || /^tests?\//.test(relPath)) {
              // counted via dir hint
            } else {
              colocatedTests += 1;
            }
          }
        }
        if (depth <= maxDepth && treeLines.length < 180) {
          treeLines.push(`${prefix}${entry.name}`);
        }
      }
    }
  }

  walk(rootDir, 1, '');

  return {
    treeLines,
    dirHintsFound: Array.from(dirHintsFound).sort(),
    sampleNames,
    jsTsCount,
    tsCount,
    jsCount,
    barrelCount,
    colocatedTests,
    testsDirCount,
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
  const deps = {
    ...(pkg?.dependencies ?? {}),
    ...(pkg?.devDependencies ?? {}),
  };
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

function main() {
  const targetArg = process.argv[2] ?? '.';
  const depthArgIdx = process.argv.indexOf('--depth');
  const maxDepth =
    depthArgIdx !== -1 && process.argv[depthArgIdx + 1]
      ? Math.max(1, Math.min(8, Number.parseInt(process.argv[depthArgIdx + 1], 10) || 6))
      : 6;

  const rootDir = path.resolve(process.cwd(), targetArg);
  if (!exists(rootDir)) {
    console.error(`Directory not found: ${rootDir}`);
    process.exit(1);
  }

  const pkg = safeReadJson(path.join(rootDir, 'package.json'));
  const nonJsFound = NON_JS_MARKERS.filter((m) => exists(path.join(rootDir, m)));
  const scan = findFilesByPattern(rootDir, maxDepth);
  const frameworks = detectFrameworks(rootDir, pkg);
  const workspaces = detectWorkspaces(rootDir, pkg);
  const aliases = getPathAliases(rootDir);
  const naming = detectNamingStyles(scan.sampleNames);

  const hasTsConfig = exists(path.join(rootDir, 'tsconfig.json'));
  const language =
    scan.jsTsCount === 0 && !pkg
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
    language,
    moduleType: pkg?.type === 'module' ? 'esm' : pkg ? 'commonjs-or-default' : 'unknown',
    frameworks,
    workspaces,
    nonJsMarkers: nonJsFound,
    architectureHints: scan.dirHintsFound,
    aliases,
    namingCounts: naming,
    conventions: {
      barrelFilesFound: scan.barrelCount,
      colocatedTestFiles: scan.colocatedTests,
      testDirectoriesFound: scan.testsDirCount,
      hasSrcDir: exists(path.join(rootDir, 'src')),
    },
    tree: scan.treeLines,
  };

  console.log(JSON.stringify(result, null, 2));
}

main();
