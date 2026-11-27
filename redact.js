// redact.js
function redact(obj, path, replacement = 'REDACTED') {
  const k = path.split('.');
  let o = obj;
  for (const x of k.slice(0, -1)) o = o?.[x];
  if (o && k.at(-1) in o) o[k.at(-1)] = replacement;
  return obj;
}

module.exports = { redact };

if (require.main === module) {
  let s = '';
  process.stdin.on('data', d => s += d).on('end', () => {
    const [path, replacement] = process.argv.slice(2);
    if (!path) { console.error('Usage: node redact.js <path> [replacement]'); process.exit(1); }
    process.stdout.write(JSON.stringify(redact(JSON.parse(s), path, replacement), null, 2) + '\n');
  });
}