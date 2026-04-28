const btn = document.getElementById('searchBtn')
const cityName = document.getElementById('cityName')
const API_key = "7d9937f51b95c255a186a489e66db1ee"

async function fetchData(city){
    try{
        console.log("City Name", city)
    let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}&units=metric`)

    let result = await res.json()
    if(result.message){
        document.getElementById("secondDiv").innerHTML = `<h1>${result.message}</h1>`

        return;
    }
    displayWeather(result)
    } catch(err) {
        console.log(err.message)
    }
}

btn.addEventListener('click', () => {
   fetchData(cityName.value)
})

function displayWeather({name, main, wind}){
    div = `<div id="weatherInfo">
                <p id="temp">${main.temp}°C</p>
                <p id="city">${name}</p>
                <div class="otherInfo">
                    <div class="wind">
                        <p>Wind</p>
                        <p>${wind.speed} m/s</p>
                    </div>

                    <div class="pressure">
                        <p>Pressure</p>
                        <p>${main.pressure} hPa</p>
                    </div>

                    <div class="humidity">
                        <p>Humidity</p>
                        <p>${main.humidity}%</p>
                    </div>
                </div>
            </div>` 

    document.getElementById('secondDiv').innerHTML = div
}

async function fetchDataByCoordinates(lati, longi){
    try{
        cityName.value = ""
        console.log("City Name", city)
    let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lati}&lon=${longi}&appid=${API_key}&units=metric`)

    let result = await res.json()
    if(result.message){
        document.getElementById("secondDiv").innerHTML = `<h1>${result.message}</h1>`

        return;
    }
    displayWeather(result)
    } catch(err) {
        console.log(err.message)
    }
}

btn.addEventListener('click', () => {
   fetchData(cityName.value)
})

document.getElementById("currLoc").addEventListener('click', () => {
    navigator.geolocation.getCurrentPosition((position) => {
        let lati = position.coords.latitude
        let longi = position.coords.longitude
        fetchDataByCoordinates(lati, longi)
    })
})