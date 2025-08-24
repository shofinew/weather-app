
async function getWeather(){
      const city = document.getElementById("city").value;
      const demo1 = document.getElementById("demo1");
      console.log(city);

      if(!city){
            demo1.innerHTML = "<p class='danger'>please select city</p>";
            return;
      }
      
      let apikey = "23643c082f5ff7db5188e40ba35421c8";
      let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;

      try{
            let res = await fetch(url);
            if(!res.ok){
                  throw new Error("HTTP error " + res.status);
            }
            let data = await res.json();
            displayWeather(data);
            console.log(data);
      }catch(error){
            console.log("error");
      }
}

function displayWeather(data){ 
      let {name, weather, timezone} = data;
      const demo = document.getElementById("demo");
      demo.innerHTML = `
      <div>
            <h2>weather in ${name}</h2>
            <p>id: ${data.id}</p>
            <p> weather: ${weather[0].description}</p>
            <p>Timezone: ${timezone}</p>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Feels Like: ${data.main.feels_like}°C</p>
      </div>
      `;
}