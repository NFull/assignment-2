function sumArr(arr) {
	let sum = 0;
	for(let i = 0; i < arr.length; i++) {
		sum = sum + arr[i]
    }
	return sum;
}

function findHighest(arr) {
	let highest = arr[0];
	for(let i = 0; i < arr.length; i++) {
		if(arr[i] > highest) {
        	highest = arr[i];
        }
    }
    return highest
}

function findLowest(arr) {
	let lowest = arr[0];
	for(let i = 0; i < arr.length; i++) {
		if(arr[i] < lowest) {
        	lowest = arr[i];
        }
    }
    return lowest
}

function calculateAverage(numbers) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum / numbers.length;
}

module.exports = {
	sumArr,
	findHighest,
	findLowest,
	calculateAverage
};

if (require.main === module) {
	const fs = require('fs');
	const path = require('path');
	const filePath = path.join(__dirname, '..', 'data', 'sample-numbers.txt');
	const raw = fs.readFileSync(filePath, 'utf8').trim();
	const numbers = raw.split(/\r?\n/).map(Number).filter(n => !Number.isNaN(n));

	const sum = sumArr(numbers);
	const avg = calculateAverage(numbers);
	const high = findHighest(numbers);
	const low = findLowest(numbers);

	console.log('Sum:', sum);
	console.log('Average:', avg);
	console.log('Highest:', high);
	console.log('Lowest:', low);
}
