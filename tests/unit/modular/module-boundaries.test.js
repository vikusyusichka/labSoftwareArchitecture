const fs = require('fs');
const path = require('path');

function collectJsFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) return collectJsFiles(fullPath);
    if (entry.isFile() && entry.name.endsWith('.js')) return [fullPath];
    return [];
  });
}

describe('Module boundaries', () => {
  test('analytics module does not import core internals directly', () => {
    const analyticsDir = path.join(__dirname, '../../../src/modules/analytics');
    const files = collectJsFiles(analyticsDir);

    const forbiddenPatterns = [
      /modules\/core\/domain/,
      /modules\\core\\domain/,
      /modules\/core\/application\/commands/,
      /modules\\core\\application\\commands/,
      /modules\/core\/application\/queries/,
      /modules\\core\\application\\queries/,
      /modules\/core\/infrastructure\/persistence/,
      /modules\\core\\infrastructure\\persistence/,
      /modules\/core\/notifications/,
      /modules\\core\\notifications/,
    ];

    const violations = files.flatMap((filePath) => {
      const content = fs.readFileSync(filePath, 'utf8');

      return forbiddenPatterns
        .filter((pattern) => pattern.test(content))
        .map((pattern) => `${filePath} violates ${pattern}`);
    });

    expect(violations).toEqual([]);
  });
});
