import ServiceTemperatura from "../services/temperatura.js"


class ControllerTemperatura {

    ConvertCelToFah(req, res) {
        try {
            const celsius = req.body.celsius

            // Chama o service
            const fahrenheit = ServiceTemperatura.ConvertCelToFah(celsius)

            res.status(200).send({ data: {celsius, fahrenheit} })
        } catch (error) {
            res.status(400).send({ msg: error.message })
        }
    }

    ConvertFahToCel(req, res) {
        try {
            const fahrenheit = req.body.fahrenheit

            // Chama o service
            const celsius = ServiceTemperatura.ConvertFahToCel(fahrenheit)

            res.status(200).send({ data: {fahrenheit, celsius} })
        } catch (error) {
            res.status(400).send({ msg: error.message })
        }
    }
}

export default new ControllerTemperatura()