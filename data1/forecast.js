const request = require("request")

const forecast = (latitude, longitude, callback) => {

    const url = "https://api.weatherapi.com/v1/current.json?key=d4f11908a5c34aaabd910038262602&q=" 
                + latitude + "," + longitude

    request({ url, json: true }, (error, response) => {

        if (error) {
            callback("Unable to connect to weather API service", undefined)
        } else if (response.body.error) {
            callback(response.body.error.message, undefined)
        } else {
            callback(undefined,
                "Location: " + response.body.location.name +
                "\nWeather: " + response.body.current.condition.text +
                "\nTemperature: " + response.body.current.temp_c + "°C" +
                "\nLatitude: " + latitude +
                "\nLongitude: " + longitude
            )
        }
    })
}

module.exports = forecast