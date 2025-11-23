/**
 * Detects the project type/tech from a repo's files
 *
 * @param files Array of file paths in the repo
 * @param packageJson Optional package.json content (string or parsed JSON)
 * @returns string - detected project/framework name
 */
export function getProjectName(files: string[], packageJson?: any): string {
  // 1️⃣ Detect from package.json dependencies
  if (packageJson) {
    const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };
    if (deps["@nestjs/core"]) return "NestJS";
    if (deps["next"]) return "Next.js";
    if (deps["react-native"]) return "React Native";
    if (deps["react"]) return "React";
    if (deps["electron"]) return "Electron";
    if (deps["@angular/core"]) return "Angular";
    if (deps["vue"]) return "Vue.js";
    if (deps["svelte"]) return "Svelte";
  }

  // 2️⃣ Detect from repo file structure
  const fileSet = new Set(files.map((f) => f.toLowerCase()));

  if (fileSet.has("package.json") && fileSet.has("next.config.js")) return "Next.js";
  if (fileSet.has("angular.json")) return "Angular";
  if (fileSet.has("vite.config.js")) return "Vite + JS Framework";
  if (fileSet.has("nest-cli.json") || fileSet.has("nest.config.ts")) return "NestJS";
  if (fileSet.has("electron.js") || fileSet.has("main.js")) return "Electron";
  if (fileSet.has("build.gradle") || fileSet.has("androidmanifest.xml")) return "Android";
  if (fileSet.has("podfile") || fileSet.has("appdelegate.swift")) return "iOS / Swift";
  if (fileSet.has("program.cs") || fileSet.has("app.config")) return ".NET";

  // 3️⃣ Fallback
  if (fileSet.has("package.json")) return "Node.js";
  if (fileSet.has("pom.xml")) return "Java / Maven";

  return "Unknown";
}
