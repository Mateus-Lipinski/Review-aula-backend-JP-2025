class ServiceTemperatura {

    ConvertCelToFah(celsius) {
        if(isNaN(celsius)) {
            throw new Error("Favor informar somente números")
        }
        return (celsius*9/5) + 32
    }

    ConvertFahToCel(fahrenheit) {
        if(isNaN(fahrenheit)) {
            throw new Error("Favor informar somente números")
        }
        return ((fahrenheit - 32) * 5/9)
    }
}

export default new ServiceTemperatura()