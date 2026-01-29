function countWords(arr) {
    return arr.length;
}

function findLongestWord(arr) {
    let longest = "";
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].length > longest.length) {
            longest = arr[i];
        }
    }
    return longest;
}

function countSentences(input) {
    if (Array.isArray(input)) {
        const lines = input;
        let count = 0;
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            for (let j = 0; j < line.length; j++) {
                const ch = line[j];
                if (ch === '.' || ch === '?' || ch === '!') {
                    count++;
                }
            }
        }
        return count;
    }
    if (typeof input === 'string') {
        const lines = input.split('\n');
        let count = 0;
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            for (let j = 0; j < line.length; j++) {
                const ch = line[j];
                if (ch === '.' || ch === '?' || ch === '!') {
                    count++;
                }
            }
        }
        return count;
    }
    return 0;
}

module.exports = {
    countWords,
    findLongestWord,
    countSentences
};

if (require.main === module) {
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

    console.log('Total Words:', countWords(words));
    console.log('Longest Word:', findLongestWord(words));
    console.log('Total Sentences:', countSentences(lines));
}