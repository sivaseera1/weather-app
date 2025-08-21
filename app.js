function getWeatherData(){
const inputData=document.getElementById("input").value
const jsDegrees=document.getElementById("degrees")
const jsPlace=document.getElementById("place")
const jsLat=document.getElementById("lat")
const jsLon=document.getElementById("lon")
const jsHum=document.getElementById("hum")
const jsPressure=document.getElementById("pressure")
const jsPopulation=document.getElementById("population")
const jsDescription=document.getElementById("des")
const cloudcolor=document.getElementById("color")


const data=fetch(`https://wttr.in/${inputData||london}?format=j1`)
.then((data)=>{
const originalData=data.json()
return originalData
}).then((originalData)=>{
console.log(originalData.nearest_area [0])
const temperature=originalData.current_condition[0].FeelsLikeC
if(temperature>25){
cloudcolor.style.color="red"
}
else{
    cloudcolor.style.color=":rgb(104, 210, 246)"
}



const name=originalData.nearest_area[0].areaName[0].value
const latitude=originalData.nearest_area[0].latitude
const longitude=originalData.nearest_area[0].longitude
const humididty=originalData.current_condition[0].humidity
const pressure=originalData.current_condition[0].pressure
const population=originalData.nearest_area[0].population
const description=originalData.current_condition[0].weatherDesc[0].value


jsDegrees.innerText=temperature
jsPlace.innerText=name
jsLat.innerText=latitude
jsLon.innerText=longitude
jsHum.innerText=humididty
jsPressure.innerText=pressure
jsPopulation.innerText=population
jsDescription.innerText=description
}).catch(()=> {
console.log("apis calling failed")
})
}