let s = '';
process.stdin.on('data', d => s += d).on('end', () => {
  const [path, replacement = 'REDACTED'] = process.argv.slice(2);
  if (!path) {
    console.error('Usage: node redact.js <dot.separated.path> [replacement]');
    process.exit(1);
  }

  const j = JSON.parse(s);
  const k = path.split('.');
  let o = j;
  for (const x of k.slice(0, -1)) { o = o?.[x]; }
  if (o && k.at(-1) in o) o[k.at(-1)] = replacement;

  process.stdout.write(JSON.stringify(j, null, 2) + '\n');
});