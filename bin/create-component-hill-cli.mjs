#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(
  import.meta.url);
const __dirname = path.dirname(__filename);
const templateDir = path.resolve(__dirname, '../template');

function printHelp() {
  console.log(`Usage:\n  create-component-hill-cli <project-name>\n\nExamples:\n  npx create-component-hill-cli my-lib\n  pnpm create component-hill-cli my-lib`);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
      continue;
    }

    fs.copyFileSync(srcPath, destPath);
  }
}

function ensureTargetDir(targetDir) {
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
    return;
  }

  const files = fs.readdirSync(targetDir);
  if (files.length > 0) {
    throw new Error(`Target directory is not empty: ${targetDir}`);
  }
}

function replacePackageName(projectDir, projectName) {
  const packageJsonPath = path.join(projectDir, 'package.json');
  const raw = fs.readFileSync(packageJsonPath, 'utf8');
  const pkg = JSON.parse(raw);
  pkg.name = projectName;
  fs.writeFileSync(packageJsonPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
}

function restoreNpmIgnore(projectDir) {
  const from = path.join(projectDir, 'npmignore');
  const to = path.join(projectDir, '.npmignore');
  if (fs.existsSync(from)) {
    fs.renameSync(from, to);
  }
}

function run() {
  const args = process.argv.slice(2);

  if (args.includes('-h') || args.includes('--help')) {
    printHelp();
    return;
  }

  const projectName = args[0];
  if (!projectName) {
    printHelp();
    process.exitCode = 1;
    return;
  }

  const targetDir = path.resolve(process.cwd(), projectName);

  try {
    ensureTargetDir(targetDir);
    copyDir(templateDir, targetDir);
    replacePackageName(targetDir, projectName);
    restoreNpmIgnore(targetDir);
  } catch (error) {
    console.error(`Failed to create template: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  console.log(`\nScaffold created at ${targetDir}`);
  console.log('\nNext steps:');
  console.log(`  cd ${projectName}`);
  console.log('  pnpm install');
  console.log('  pnpm build');
}

run();