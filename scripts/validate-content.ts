import { validateContent } from '../src/lib/validation/validate';

async function main() {
  const rootDir = process.cwd();
  const result = await validateContent(rootDir);

  for (const issue of result.issues) {
    console.log(
      `${issue.gate} ${issue.file} ${issue.field ? issue.field + '=' + issue.value : ''} — ${issue.message} -> ${issue.action}`,
    );
  }

  console.log(
    `\n${result.documents.length} documents, ${result.routes.length} document-backed routes, ${result.issues.length} issues.`,
  );

  if (result.issues.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
