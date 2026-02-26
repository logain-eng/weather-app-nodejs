const request = require("request")

const geocode = (country, callback) => {
    const url = "https://api.maptiler.com/geocoding/" +
        encodeURIComponent(country) +
        ".json?key=mtbsiztJJZG9czcEO3Yr"

    request({ url, json: true }, (error, response) => {
        if (error) {
            callback("Unable to connect to MapTiler service", undefined)
        } else if (!response.body.features || response.body.features.length === 0) {
            callback("Country not found", undefined)
        } else {
            const data = response.body.features[0].center
            callback(undefined, {
                longitude: data[0],
                latitude: data[1]
            })
        }
    })
}

module.exports = geocode