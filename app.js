const forecast = require("./data1/forecast")
const geocode = require("./data1/geocode")

//country name 
const country = process.argv[2]

if (!country) {
    console.log("Please provide a country name")
    process.exit()
}

geocode(country, (error, data) => {
    if (error) {
        return console.log("ERROR:", error)
    }

    forecast(data.latitude, data.longitude, (error, weatherData) => {
        if (error) {
            return console.log("ERROR:", error)
        }

        console.log("\n=== Weather Information ===")
        console.log("Country:", country)
        console.log(weatherData)
    })
})