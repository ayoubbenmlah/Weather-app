const weatherForm=document.querySelector(".weatherForm");
const cityInput=document.querySelector(".cityInput");
const card=document.querySelector(".card");
const apiKey="35714c4930fce36376d3b20830b484b0";

weatherForm.addEventListener("submit",async event=>{
  event.preventDefault();
  const city=cityInput.value;
  if(city){
    try{
        const weatherData=await getweatherdata(city,apiKey);
        displayweatherinfo(weatherData);
    }catch(error){
        displayerror(error)
    }

  }else{
    displayerror("Please enter a city");
  }
});

async function getweatherdata(city,apiKey){
    const api_url=`https://api.openweathermap.org/data/2.5/weather?q= ${city} &appid=${apiKey}`;
    const response=await fetch(api_url);
    console.log(response);
    if(!response.ok){
        throw new Error("Could not fetch weather data");
    }
    
    return await response.json();//who is json
}


function displayweatherinfo(data){
    
    const {name:city
           ,main:{temp,humidity,}
           ,weather:[{description,id}]}=data;
           
    card.textContent="";
    card.style.display="flex";
    
    const cityDisplay=document.createElement("h1");
    const tempDisplay=document.createElement("p");
    const humidityDisplay=document.createElement("p");
    const descDisplay=document.createElement("p");
    const weatherEmoji=document.createElement("p");

    cityDisplay.textContent=city;
    cityDisplay.classList.add("cityDisplay")

    tempDisplay.textContent=`${(temp-273.15).toFixed(1)}°C`;
    tempDisplay.classList.add("tempDisplay");
    
    humidityDisplay.textContent=`Humidity: ${humidity}`;
    humidityDisplay.classList.add("humidityDisplay");
    
    descDisplay.textContent=`Description: ${description}`;
    descDisplay.classList.add("descDisplay");
    
    weatherEmoji.textContent=getweatheremoji(id);
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);
}      

function getweatheremoji(weatherId){
    
    switch(true){
        case(weatherId>=200 && weatherId<300):
            return "🌩️"
        case(weatherId>=300 && weatherId<400):
            return "🌧️"
        case(weatherId>=500 && weatherId<600):
            return "🌧️"
        case(weatherId>=600 && weatherId<700):
            return "❄️"
        case(weatherId>=700 && weatherId<800):
            return "🌫️"
        case(weatherId==800):
            return "☀️"
        case(weatherId>800):
            return "☁️"
        default:
            return "❓";
    }
}

function displayerror(message){

    const errordisplay=document.createElement("p");
    errordisplay.textContent=message;
    errordisplay.classList.add("error_display");
    card.textContent="";
    card.style.display="flex";
    card.appendChild(errordisplay);
}