const { countWords, findLongestWord, countSentences } = require('../src/textAnalyzer');

const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '..', 'data', 'sample-text.txt');
const raw = fs.readFileSync(filePath, 'utf8');

const lines = raw.split('\n');
    const words = [];
    for (let i = 0; i < lines.length; i++) {
        const parts = lines[i].split(' ');
        for (let j = 0; j < parts.length; j++) {
            const w = parts[j].trim();
            if (w.length > 0) {
                words.push(w);
            }
        }
}

describe('Text Analyzer (using data/sample-text.txt)', () => {
    
    test('counts the words', () => {
        expect(countWords(words)).toBe(207);
    }); 

    test('finds the longest word', () => {
        expect(findLongestWord(words)).toBe('authentication,');
    });

    test('counts the sentences', () => {
        expect(countSentences(lines)).toBe(14);
    });
    
});