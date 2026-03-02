import { Sum, Subtract, isEven, Divide } from "./calculator"

describe("Estou testando apenas as funções do calculator.js", () => {
    test("Sum: deve somar corretamente", ()=>{
        expect(Sum(2, 3)).toBe(5)
    })
    
    test("Subtract: deve subtrair corretamente.", ()=>{
        expect(Subtract(5, 3)).toBe(2)
    })
    
    test("isEven: deve retornar True para número pares.", ()=>{
        expect(isEven(6)).toBe(true)
    })
    
    test("isEven: deve retornar True para número pares.", ()=>{
        expect(isEven(5)).toBe(false)
    })
    
    test("Divide: deve identificar erro ao dividir por zero.", ()=>{
        expect(() => Divide(6, 0)).toThrow("Não pode ser zero.")
    })
})