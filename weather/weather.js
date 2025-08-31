const KeyApi = "9052ee073c680d55221934b01086b3c8";
const ApiBase = "https://api.openweathermap.org/data/2.5/weather?";

const search = document.querySelector(".search input");
const searchBnt = document.querySelector(".search button");
const weatherIcon=document.querySelector(".weath-icon")

async function CheckWeather(city) {
 
    const url = `${ApiBase}q=${city}&units=metric&appid=${KeyApi}`;

    try {
        const response = await fetch(url);
        if(response.status===404){
            document.querySelector('.error h5').style.display='block'
        }
        else{
              document.querySelector('.error h5').style.display='none'
        }
        const date = await response.json();
        console.log(date)
        if (date.weather[0].main==='Clouds'){
            weatherIcon.src="image/clouds.png";

        }
        
        else if (date.weather[0].main==='Rain'){
            weatherIcon.src="image/rain.png";
        }
         else if (date.weather[0].main==='Drizzle'){
            weatherIcon.src="image/drizzle.png";
        }

         else if (date.weather[0].main==='Clear'){
            weatherIcon.src="image/clear.png";
        }
        document.querySelector(".city").innerHTML = date.name;
        document.querySelector(".temp").innerHTML = Math.round(date.main.temp) + "°C";  // Already in Celsius
        document.querySelector(".humidity").innerHTML = date.main.humidity + '%';
        document.querySelector(".speed").innerHTML = Math.round(date.wind.speed) + " km/h";
        document.querySelector(".weather").style.display='block'


    } catch (error) {
        console.error(error);
       
    }
}

searchBnt.addEventListener("click", () => {
    const city = search.value.trim();

        CheckWeather(city);

});