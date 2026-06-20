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

describe('Domain architecture', () => {
  test('domain layer does not import infrastructure, presentation, application or framework packages', () => {
    const domainDir = path.join(__dirname, '../../../src/modules/core/domain');
    const forbiddenPatterns = [
      /require\(['"].*application/,
      /require\(['"].*infrastructure/,
      /require\(['"].*presentation/,
      /require\(['"]express['"]\)/,
      /require\(['"]jsonwebtoken['"]\)/,
      /require\(['"]bcryptjs['"]\)/,
    ];

    const violations = collectJsFiles(domainDir).flatMap((filePath) => {
      const content = fs.readFileSync(filePath, 'utf8');
      return forbiddenPatterns
        .filter((pattern) => pattern.test(content))
        .map((pattern) => `${filePath} violates ${pattern}`);
    });

    expect(violations).toEqual([]);
  });
});
