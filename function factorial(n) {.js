function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}
let num1 = 16;
let result = factorial(num1);
console.log("Факториал числа равен:" + result);