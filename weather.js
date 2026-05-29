let apiKey = "a186934ac9cb0006a85a1566990a1e0e"

let searchBtn = document.querySelector("#search-btn");
let resultBox = document.querySelector("#result");

searchBtn.addEventListener("click",async () => {
  let cityName = document.querySelector("#city-name").value.trim();

  if(cityName === ""){
    resultBox.classList.remove("hidden");
    resultBox.innerHTML = `<h3>Please Enter a City Name</h3>`;
    return;
  }

  try{
  } catch(error){
    console.log(error);
    resultBox.innerHTML = `<h3> Error in fetching weather data...</h3>`;
  }
});