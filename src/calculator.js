export function Sum(numOne, numTwo){
    return numOne + numTwo
}

export function Subtract(x, y) {
    return x - y
}

export function isEven(number) {
    return number % 2 === 0
}

export function Divide(a, b) {
    if (b === 0){
        throw new Error("Não pode ser zero.")
    }
    return a / b
}