const { sumArr, findHighest, findLowest, calculateAverage } = require('../src/numberProcessor');

const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '..', 'data', 'sample-numbers.txt');
const raw = fs.readFileSync(filePath, 'utf8');

const lines = raw.split('\n');
	const numbers = [];
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i].trim();
		if (line.length === 0) continue;
            const n = parseFloat(line);
            if (!Number.isNaN(n)) {
                numbers.push(n);
		}
	}

describe('Number Processor (using data/sample-numbers.txt)', () => {
    
    test('sums the numbers', () => {
        expect(sumArr(numbers)).toBe(2597);
    });

    test('finds the highest number', () => {
        expect(findHighest(numbers)).toBe(96);
    });

    test('finds the lowest number', () => {
        expect(findLowest(numbers)).toBe(73);
    });

    test('calculates the average', () => {
        expect(calculateAverage(numbers)).toBeCloseTo(86.56666666666666, 10);
    });
});

