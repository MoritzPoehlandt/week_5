/*****The Simple Calculator********/
const { multiply, format_name, isAdult, getEvenNumbers, divide } = require('../week_5.js');

test('Basic multiplication', () => {
    expect(multiply(1, 1)).toBe(1);
    expect(multiply(1, 5)).toBe(5);
    expect(multiply(2, 2)).toBe(4);
});

test('Multiplication with zero', () => {
    expect(multiply(0, 5)).toBe(0);
    expect(multiply(5, 0)).toBe(0);
    expect(multiply(0, 0)).toBe(0);
});

test('Multiplication with negative numbers', () => {
    expect(multiply(-1, 5)).toBe(-5);
    expect(multiply(5, -1)).toBe(-5);
    expect(multiply(-2, -3)).toBe(6);
});

/*****The String Formatter********/

test("format_name basic test", () => {    
    expect(format_name("John", "Smith")).toBe("Smith, John");
    expect(format_name(" John", "Smith")).toBe("Smith, John");
    expect(format_name(" JoHn", "SMiTh")).toBe("Smith, John");
    expect(format_name(" jOHn", "       SmitH       ")).toBe("Smith, John")
});

/*****The Membership Checker********/

test('Check adult ages', () => {
    expect(isAdult(18)).toBe(true);
    expect(isAdult(20)).toBe(true);
    expect(isAdult(30)).toBe(true);
});

test('Check non-adult ages', () => {
    expect(isAdult(0)).toBe(false);
    expect(isAdult(5)).toBe(false);
    expect(isAdult(17)).toBe(false);
});

/*****The List Filter********/

test('Get even numbers from array', () => {
    expect(getEvenNumbers([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
    expect(getEvenNumbers([10, 15, 20, 25])).toEqual([10, 20]);
    expect(getEvenNumbers([-2, -1, 0, 1, 2])).toEqual([-2, 0, 2]);
    expect(getEvenNumbers([1, 3, 5])).toEqual([]);
    expect(getEvenNumbers([])).toEqual([]);
});

/*****The Error Handler********/

test('Division by zero', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero is not allowed.');
});
