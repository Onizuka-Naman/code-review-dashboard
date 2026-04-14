const fs = require('fs');
const path = require('path');

function combineFiles(rootDir, outputFile) {
    const output = fs.createWriteStream(outputFile, { encoding: 'utf8' });

    function traverse(dir) {
        const files = fs.readdirSync(dir);
        for (const file of files) {
            const fullPath = path.join(dir, file);
            const stats = fs.statSync(fullPath);

            if (stats.isDirectory()) {
                if (file !== 'node_modules' && file !== 'dist' && file !== 'assets') {
                    traverse(fullPath);
                }
            } else if (file.endsWith('.js') || file.endsWith('.jsx') || file.endsWith('.css')) {
                const relativePath = path.relative(rootDir, fullPath);
                output.write(`## File: ${path.join('src', relativePath)}\n\n`);

                let ext = path.extname(file).slice(1);
                if (ext === 'jsx') ext = 'javascript';

                output.write('```' + ext + '\n');
                output.write(fs.readFileSync(fullPath, 'utf8'));
                output.write('\n```\n\n');
            }
        }
    }

    traverse(rootDir);
}

combineFiles('src', 'combined_source.md');
console.log('Finished combining files.');
