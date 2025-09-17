const apikey="2f0c5c2d4f34b59d220d8f7b0fce0f46";
const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
var city=document.querySelector(".search input");
var citybtn=document.querySelector(".search button");
var weatherimg=document.querySelector(".rain");
async function key(city) {
    const response = await fetch(apiurl + `${city}&apikey=${apikey}`);
    var data= await response.json();
    console.log(data);
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+"Km/h";
    if(data.weather[0].main=="Clouds"){
        weatherimg.src="images/clouds.png";
    }
    else if(data.weather[0].main=="Clear"){
        weatherimg.src="images/clear.png";
    }
    else if(data.weather[0].main=="Rain"){
        weatherimg.src="images/rain.png";
    }
    else if(data.weather[0].main=="Humidity"){
        weatherimg.src="images/humidity.png";
    }
    else if(data.weather[0].main=="Snow"){
        weatherimg.src="images/snow.png";
    }
    else if(data.weather[0].main=="Wind"){
        weatherimg.src="images/wind.png";
    }
    else if(data.weather[0].main=="Mist"){
        weatherimg.src="images/mist.png";
    }
    else if(data.weather[0].main=="Drizzle"){
        weatherimg.src="images/drizzle.png";
    }
}
citybtn.addEventListener("click",()=>{
    key(city.value);
    city.value="";
})
city.addEventListener("keypress",(event)=>{
    if(event.key=="Enter"){
        key(city.value);
        city.value="";
    }
})

