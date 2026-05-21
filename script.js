async function getWeather() {
    try {
        let city=document.getElementById("city").value;
        let apiKey="0725fdb671113586c8ab38a82edf8d57";
        let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        let response= await fetch(url);
        let data=await response.json();
    console.log(data);

    if(data.cod !=200) {
        document.getElementById("result").innerHTML=data.message;
        return;
    }
        document.getElementById("result").innerHTML=`
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp}C</p>
        <p>Weather: ${data.weather[0].main}</p>
        <p>Humidity: ${data.main.humidity} %</p>
        `;
    }
    catch(error) {
        console.log(error);
    } 
}