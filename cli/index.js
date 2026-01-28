const path = require('path');
const fs = require('fs-extra');
const { Command } = require('commander');
const inquirer = require('inquirer');
const kleur = require('kleur');

const TEMPLATE_DIR = path.join(__dirname, 'templates');

const templates = [
  {
    key: 'landing',
    label: 'Abdul Salam Landing',
    description: 'Hero-driven marketing page with call-to-action and feature highlights.'
  },
  {
    key: 'dashboard',
    label: 'Insight Dashboard',
    description: 'Analytics dashboard with cards, charts, and responsive layout.'
  },
  {
    key: 'starter',
    label: 'Minimal Starter',
    description: 'Lightweight HTML starter for experiments and quick prototypes.'
  }
];

const sanitizeName = (name) => name.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '') || 'abdul-salam-app';

async function validateTargetDir(targetDir, force) {
  const exists = await fs.pathExists(targetDir);
  if (!exists) {
    await fs.ensureDir(targetDir);
    return;
  }

  const contents = await fs.readdir(targetDir);
  if (contents.length === 0) {
    return;
  }

  if (!force) {
    throw new Error(`Directory '${targetDir}' is not empty. Use --force to overwrite.`);
  }

  await fs.emptyDir(targetDir);
}

async function copyTemplate(templateKey, targetDir, replacements) {
  const templatePath = path.join(TEMPLATE_DIR, templateKey);
  const exists = await fs.pathExists(templatePath);

  if (!exists) {
    throw new Error(`Template '${templateKey}' not found.`);
  }

  await fs.copy(templatePath, targetDir, {
    overwrite: true,
    errorOnExist: false,
    filter: (src) => !src.endsWith('.tmpl')
  });

  const files = await collectFiles(targetDir);
  for (const filePath of files) {
    const ext = path.extname(filePath);
    if (!['.html', '.css', '.js', '.json', '.md'].includes(ext)) {
      continue;
    }
    let content = await fs.readFile(filePath, 'utf8');
    content = Object.entries(replacements).reduce(
      (acc, [key, value]) => acc.replace(new RegExp(`__${key}__`, 'g'), value),
      content
    );
    await fs.writeFile(filePath, content, 'utf8');
  }
}

async function collectFiles(startDir) {
  const entries = await fs.readdir(startDir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(startDir, entry.name);
      if (entry.isDirectory()) {
        return collectFiles(fullPath);
      }
      return fullPath;
    })
  );
  return files.flat();
}

async function promptForTemplate() {
  const { template } = await inquirer.prompt([
    {
      name: 'template',
      type: 'list',
      message: 'Select a template',
      choices: templates.map((tmpl) => ({
        name: `${tmpl.label} — ${tmpl.description}`,
        value: tmpl.key
      })),
      default: templates[0].key
    }
  ]);
  return template;
}

async function promptForEnhancements() {
  const { includeGit } = await inquirer.prompt([
    {
      name: 'includeGit',
      type: 'confirm',
      message: 'Initialise a git repository?',
      default: true
    }
  ]);
  return { includeGit };
}

async function initialiseGit(targetDir) {
  const execa = await import('execa');
  await execa.execa('git', ['init'], { cwd: targetDir });
  await execa.execa('git', ['add', '.'], { cwd: targetDir });
  await execa.execa('git', ['commit', '-m', 'chore: bootstrap Abdul Salam project'], { cwd: targetDir });
}

async function handleCreate(directoryArg, { template: templateOption, force, interactive }) {
  const cwd = process.cwd();
  const targetFolder = directoryArg ? directoryArg.trim() : 'abdul-salam-app';
  const targetDir = path.resolve(cwd, targetFolder === '.' ? '' : targetFolder);
  const projectName = targetFolder === '.' ? path.basename(targetDir) : sanitizeName(path.basename(targetDir));

  await validateTargetDir(targetDir, force);

  const chosenTemplate = templateOption || (interactive ? await promptForTemplate() : templates[0].key);
  const enhancements = interactive ? await promptForEnhancements() : { includeGit: false };

  const replacements = {
    PROJECT_NAME: projectName,
    YEAR: new Date().getFullYear().toString()
  };

  await copyTemplate(chosenTemplate, targetDir, replacements);

  if (enhancements.includeGit) {
    try {
      await initialiseGit(targetDir);
    } catch (error) {
      console.warn(kleur.yellow(`\n⚠️  Git initialisation skipped: ${error.message}`));
    }
  }

  console.log(`\n${kleur.green('✔ Success!')} Project ready at ${kleur.cyan(targetDir)}`);
  console.log(`\nNext steps:`);
  console.log(`  ${kleur.gray('$')} cd ${targetFolder === '.' ? '.' : projectName}`);
  console.log(`  ${kleur.gray('$')} npx serve .   ${kleur.gray('# or open index.html manually')}`);
}

async function listTemplates() {
  console.log(`\n${kleur.bold('Available templates')}`);
  templates.forEach((template) => {
    console.log(`  ${kleur.cyan(template.key.padEnd(10))} ${template.label}`);
    console.log(`    ${kleur.gray(template.description)}`);
  });
}

async function run() {
  const program = new Command();

  program
    .name('abdul-salam')
    .description('Abdul Salam CLI — scaffold polished web projects at terminal speed.')
    .version('1.0.0');

  program
    .command('create [directory]')
    .description('Create a new Abdul Salam project')
    .option('-t, --template <name>', 'Template to use (landing, dashboard, starter)')
    .option('-f, --force', 'Overwrite target directory if not empty', false)
    .option('-i, --interactive', 'Enable guided setup prompts', false)
    .action((directory, options) => handleCreate(directory, options));

  program
    .command('list')
    .description('List available templates')
    .action(() => listTemplates());

  if (!process.argv.slice(2).length) {
    program.help();
  }

  await program.parseAsync(process.argv);
}

module.exports = { run };
