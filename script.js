// === New Functions (Requested P1 - P5) ===
// P1: Check Even or Odd - prints "Even" or "Odd"
function checkEvenOdd(num) {
    if (typeof num !== 'number' || !Number.isFinite(num)) {
        console.log('Invalid input: not a finite number');
        return;
    }
    console.log(num % 2 === 0 ? 'Even' : 'Odd');
}

// P2: Calculate Square - returns the square of a number
function square(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
        return NaN;
    }
    return n * n;
}

// P3: Print Table of a Number - prints multiplication table up to 10
function printTable(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
        console.log('Invalid input: not a finite number');
        return;
    }
    for (let i = 1; i <= 10; i++) {
        console.log(`${n} × ${i} = ${n * i}`);
    }
}

// P4: Find the Maximum of Two Numbers - returns the larger
function findMax(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        return NaN;
    }
    return a > b ? a : b;
}

// P5: Check if Number is Positive, Negative, or Zero
function checkNumber(num) {
    if (typeof num !== 'number' || !Number.isFinite(num)) {
        console.log('Invalid input: not a finite number');
        return;
    }
    if (num > 0) console.log('Positive');
    else if (num < 0) console.log('Negative');
    else console.log('Zero');
}

// Example usages (you can remove or comment these out when embedding in a larger app)
console.log('=== Examples for P1-P5 ===');
checkEvenOdd(7);          // Odd
checkEvenOdd(10);         // Even
console.log('square(5) =', square(5));
printTable(3);
console.log('findMax(10, 20) =', findMax(10, 20));
checkNumber(0);

// P1: Print all even numbers from 1 to 10
console.log("=== P1: Even numbers from 1 to 10 ===");
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// P2: Print the multiplication table of prompted value (up to 10 times)
console.log("\n=== P2: Multiplication Table ===");
let tableNum = prompt("Enter a number for multiplication table:");
if (tableNum !== null) {
    tableNum = parseInt(tableNum);
    for (let i = 1; i <= 10; i++) {
        console.log(`${tableNum} × ${i} = ${tableNum * i}`);
    }
}

// P3: Find and print the sum of numbers from value a to value b
console.log("\n=== P3: Sum of numbers from a to b ===");
let valueA = prompt("Enter starting value (a):");
let valueB = prompt("Enter ending value (b):");
if (valueA !== null && valueB !== null) {
    valueA = parseInt(valueA);
    valueB = parseInt(valueB);
    let sum = 0;
    for (let i = valueA; i <= valueB; i++) {
        sum += i;
    }
    console.log(`Sum of numbers from ${valueA} to ${valueB} = ${sum}`);
}

// P4: Print numbers from 10 down to 1
console.log("\n=== P4: Numbers from 10 down to 1 ===");
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// P5: Print the square of prompted number
console.log("\n=== P5: Square of prompted number ===");
let squareNum = prompt("Enter a number to find its square:");
if (squareNum !== null) {
    squareNum = parseInt(squareNum);
    console.log(`Square of ${squareNum} = ${squareNum * squareNum}`);
}

// P6: Count and print how many even and odd numbers exist between prompted value 1 and prompted value 2
console.log("\n=== P6: Count of even and odd numbers ===");
let rangeStart = prompt("Enter starting value:");
let rangeEnd = prompt("Enter ending value:");
if (rangeStart !== null && rangeEnd !== null) {
    rangeStart = parseInt(rangeStart);
    rangeEnd = parseInt(rangeEnd);
    let evenCount = 0;
    let oddCount = 0;
    for (let i = rangeStart; i <= rangeEnd; i++) {
        if (i % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }
    console.log(`Even numbers: ${evenCount}`);
    console.log(`Odd numbers: ${oddCount}`);
}

// P7: Calculate the factorial of a prompted number
console.log("\n=== P7: Factorial ===");
let factNum = prompt("Enter a number to find its factorial:");
if (factNum !== null) {
    factNum = parseInt(factNum);
    let factorial = 1;
    for (let i = 1; i <= factNum; i++) {
        factorial *= i;
    }
    console.log(`Factorial of ${factNum} = ${factorial}`);
}

// P8: Print a triangle of stars using loops
console.log("\n=== P8: Triangle of Stars ===");
let rows = prompt("Enter number of rows for triangle:");
if (rows !== null) {
    rows = parseInt(rows);
    for (let i = 1; i <= rows; i++) {
        let stars = "";
        for (let j = 1; j <= i; j++) {
            stars += "*";
        }
        console.log(stars);
    }
}

// P9: Print all prime numbers between prompted value 1 and prompted value 2
console.log("\n=== P9: Prime numbers ===");
let primeStart = prompt("Enter starting value:");
let primeEnd = prompt("Enter ending value:");
if (primeStart !== null && primeEnd !== null) {
    primeStart = parseInt(primeStart);
    primeEnd = parseInt(primeEnd);
    
    function isPrime(num) {
        if (num <= 1) return false;
        if (num <= 3) return true;
        if (num % 2 === 0 || num % 3 === 0) return false;
        for (let i = 5; i * i <= num; i += 6) {
            if (num % i === 0 || num % (i + 2) === 0) return false;
        }
        return true;
    }
    
    console.log(`Prime numbers between ${primeStart} and ${primeEnd}:`);
    for (let i = primeStart; i <= primeEnd; i++) {
        if (isPrime(i)) {
            console.log(i);
        }
    }
}

// P10: Print all odd numbers from prompted value 1 to prompted value 2
console.log("\n=== P10: Odd numbers ===");
let oddStart = prompt("Enter starting value:");
let oddEnd = prompt("Enter ending value:");
if (oddStart !== null && oddEnd !== null) {
    oddStart = parseInt(oddStart);
    oddEnd = parseInt(oddEnd);
    console.log(`Odd numbers between ${oddStart} and ${oddEnd}:`);
    for (let i = oddStart; i <= oddEnd; i++) {
        if (i % 2 !== 0) {
            console.log(i);
        }
    }
}
