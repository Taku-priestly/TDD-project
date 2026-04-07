const { add } = require('./calculator');

test('adds 2 + 3 to equal 5', () => {
    expect(add(2, 3)).toBe(5);
});


test('adds negative numbers', () => {
    expect(add(-2, -3)).toBe(-5);
});


test('adds zero correctly', () => {
    expect(add(0, 5)).toBe(5);
});