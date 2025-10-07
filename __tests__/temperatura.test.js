import {describe, expect, it} from '@jest/globals'
import ServiceTemperatura from '../src/services/temperatura.js'

describe("Testando a função Celsius to Fahrenheit", () => {
    it("Testando o valor zero", () => {
        const fah = ServiceTemperatura.ConvertCelToFah(0)
        expect(fah).toBe(32)
    })
})