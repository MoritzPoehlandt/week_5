function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error('Division by zero is not allowed.');
    }
    return a / b;
}

function getEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

function isAdult(age) {
    return age >= 18;
}

function capitalizeNamePart(value) {
    const normalized = String(value).trim().replace(/\s+/g, ' ').toLowerCase();
    if (normalized.length === 0) return '';
    return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

function format_name(first, last) {
    const formattedFirst = capitalizeNamePart(first);
    const formattedLast = capitalizeNamePart(last);
    return `${formattedLast}, ${formattedFirst}`;
}

module.exports = { multiply, divide, getEvenNumbers, isAdult, format_name};