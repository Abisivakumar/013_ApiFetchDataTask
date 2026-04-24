const button=document.getElementById("printId")
button.addEventListener("click",()=>{
fetch(`https://restcountries.com/v3.1/name,population/${countryName}`)
.then(response=>response.json())
.then(data=>{
  data.forEach(country=>{
    console.log(country.population);
  });
})
})

fetch("https://restcountries.com/v3.1/all?fields=name,capital,population,flags")
.then(response=>response.json())
.then(data=>{
  data.forEach(country=>{
    console.log(country.name.common,":",country.population);
  });
})

fetch('https://restcountries.com/v3.1/all?fields=name,languages')
.then(res => res.json())
  .then(data => {
    data.forEach(country => {
      if (country.languages) {
        const langList = Object.values(country.languages).join(', ');
        
        console.log(`Country: ${country.name.common} | Languages: ${langList}`);
      }
    });
  })
  

