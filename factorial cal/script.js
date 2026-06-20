const numberInput = document.getElementById('numberInput');
const calculateBtn = document.getElementById('calculateBtn');
const output = document.getElementById('output');

function factorial(value) {
	let result = 1;

	for (let index = 2; index <= value; index += 1) {
		result *= index;
	}

	return result;
}

calculateBtn.addEventListener('click', () => {
	const value = Number(numberInput.value);

	if (!Number.isInteger(value) || value < 0) {
		output.textContent = 'Enter a valid non-negative whole number';
		return;
	}

	output.textContent = String(factorial(value));
});
