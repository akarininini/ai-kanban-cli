#!/usr/bin/env node
/**
 * Build script for creating the kanban skill package
 *
 * Usage: node scripts/build-skill.js
 *
 * This script:
 * 1. Bundles the CLI with all dependencies into a single file
 * 2. Copies the bundle to skills/kanban/scripts/
 * 3. Creates a .skill zip file in dist/ (using system zip command)
 */

import { build } from 'esbuild';
import { mkdir, rm, cp } from 'fs/promises';
import { existsSync } from 'fs';
import { resolve, relative } from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const ROOT_DIR = resolve(__dirname, '..');
const SKILL_DIR = resolve(ROOT_DIR, 'skills/kanban');
const DIST_DIR = resolve(ROOT_DIR, 'dist');
const BUNDLE_FILE = resolve(SKILL_DIR, 'scripts/kanban.bundle.cjs');

async function bundle() {
  console.log('📦 Bundling CLI with esbuild...');

  await build({
    entryPoints: [resolve(ROOT_DIR, 'src/bin/index.ts')],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    outfile: BUNDLE_FILE,
    external: ['canvaskit-wasm'], // CanvasKit is an external module with WASM
    minify: false,
    sourcemap: false,
  });

  console.log(`   ✓ Created: ${relative(ROOT_DIR, BUNDLE_FILE)}`);
}

async function createSkillPackage() {
  console.log('📦 Creating skill package...');

  const skillFile = resolve(DIST_DIR, 'kanban.skill');
  const zipFile = resolve(DIST_DIR, 'kanban.zip');

  // Ensure directories exist
  if (!existsSync(DIST_DIR)) {
    await mkdir(DIST_DIR, { recursive: true });
  }

  // Remove existing files
  if (existsSync(skillFile)) {
    await rm(skillFile);
  }
  if (existsSync(zipFile)) {
    await rm(zipFile);
  }

  // Use system zip command with kanban/ prefix directory
  // Create temp directory structure, zip it, then cleanup
  const tempDir = resolve(DIST_DIR, 'kanban-temp');
  const canvaskitWasmSrc = resolve(ROOT_DIR, 'node_modules/canvaskit-wasm/bin/canvaskit.wasm');
  const canvaskitJsSrc = resolve(ROOT_DIR, 'node_modules/canvaskit-wasm/bin/canvaskit.js');
  const canvaskitPackageJson = resolve(ROOT_DIR, 'node_modules/canvaskit-wasm/package.json');

  const cmd = `
    rm -rf "${tempDir}" && \
    mkdir -p "${tempDir}/kanban/scripts" && \
    mkdir -p "${tempDir}/kanban/node_modules/canvaskit-wasm/bin" && \
    cp "${SKILL_DIR}/SKILL.md" "${tempDir}/kanban/" && \
    cp "${BUNDLE_FILE}" "${tempDir}/kanban/scripts/" && \
    cp "${canvaskitPackageJson}" "${tempDir}/kanban/node_modules/canvaskit-wasm/" && \
    cp "${canvaskitJsSrc}" "${tempDir}/kanban/node_modules/canvaskit-wasm/bin/" && \
    cp "${canvaskitWasmSrc}" "${tempDir}/kanban/node_modules/canvaskit-wasm/bin/" && \
    cd "${tempDir}" && \
    zip -r "${skillFile}" kanban -x "*.pyc" -x "__pycache__/*" -x ".DS_Store" && \
    cp "${skillFile}" "${zipFile}" && \
    rm -rf "${tempDir}"
  `;

  try {
    execSync(cmd, { stdio: 'pipe' });

    // Get file size
    const stats = execSync(`stat -c%s "${skillFile}" 2>/dev/null || stat -f%z "${skillFile}"`).toString().trim();
    const sizeKB = (parseInt(stats) / 1024).toFixed(1);

    console.log(`   ✓ Created: ${relative(ROOT_DIR, skillFile)} (${sizeKB} KB)`);
    console.log(`   ✓ Created: ${relative(ROOT_DIR, zipFile)} (${sizeKB} KB)`);
  } catch (error) {
    throw new Error('Failed to create zip file. Make sure zip command is available.');
  }
}

async function main() {
  console.log('🚀 Building kanban skill...\n');

  try {
    // Step 1: Bundle the CLI
    await bundle();

    // Step 2: Create skill package
    await createSkillPackage();

    console.log('\n✅ Skill build complete!');
    console.log(`   Skill file: dist/kanban.skill`);
    console.log(`   Bundle:     skills/kanban/scripts/kanban.bundle.cjs`);
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

main();
