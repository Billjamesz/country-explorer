const themeBtn = document.querySelector("#theme-btn");
const searchInput = document.querySelector("#search-input");
const regionFilter = document.querySelector("#region-filter");
const countryContainer = document.querySelector("#country-container");
const sortFilter = document.querySelector("#sort-filter");
const countryDetails = document.querySelector("#country-details")

 //fetch("https://countries.dev/countries?fields=name,capital,region,population,flags")
    
//.then((response) => {
    //return response.json();
//}
//)

//.then((data) => {
   // console.log(data);
   // console.log(data.length);
   // console.log(data[0].name);
//})

//.catch((error) => {
   // console.log("Error fetching countries:", error);
//});

let allCountries = []

async function getCountries(){
    try {
    const response = await
    fetch("https://countries.dev/countries?fields=name,capital,region,population,flags");
    
    if(!response.ok){
        throw new Error("Failed to fetch countries");
    }
    const data = await response.json()

    allCountries = data;

    console.log(data);
    displayCountries(allCountries);

        
    } 
    catch (error) {
        console.log(error.message);
    }

   
}
 getCountries();

 //SEARCH INPUT
    searchInput.addEventListener("input", applyFilters)//() => {
    //const input = searchInput.value;

   // const filteredCountries =
       // allCountries.filter((country) => {
            //const nameMatch = country.name.toLowerCase().includes(input.toLowerCase());
            //const capitalMatch = 
            //country.capital?.toLowerCase().includes(input.toLowerCase());
        
            //return nameMatch || capitalMatch;
       // });

    
    
        //displayCountries(filteredCountries);
 //});

 function displayCountries(countries){
    countryContainer.innerHTML = "";
    
    countries.forEach((country) => {
        const card = document.createElement("div");
        const flag = document.createElement("img");
        const name = document.createElement("h2");
        const capital = document.createElement("p");
        const region = document.createElement("p");
        const population = document.createElement("p");
        
        card.classList.add("country-card");
        name.textContent = country.name;
        flag.src = country.flags.png
        flag.classList.add("country-card-img")
        capital.textContent = `Capital: ${country.capital}`;
        region.textContent = `Region: ${country.region}`;
        population.textContent = `Population: ${country.population.toLocaleString()}`;

        
        card.append(flag, name, capital, region, population);
        countryContainer.append(card);

        card.addEventListener("click", () => {
            countryDetails.innerHTML =""

            countryContainer.style.display = "none"

            //const card2 = document.createElement("div");
           const flag2 = document.createElement("img");
           const name2 = document.createElement("h2");
           const capital2 = document.createElement("p");
           const region2 = document.createElement("p");
           const population2 = document.createElement("p");
           const backButton = document.createElement("button")
            
             backButton.addEventListener("click", () => {
                countryContainer.style.display = "block"
                countryDetails.innerHTML = ""
            })

            backButton.textContent = "Back to countries";
            name2.textContent = country.name;
            flag2.src = country.flags.png
            flag2.classList.add("detail-flag")
            capital2.textContent = `Capital: ${country.capital}`;
            region2.textContent = `Region: ${country.region}`;
            population2.textContent = `Population: ${country.population.toLocaleString()}`;
        

            countryDetails.append(
                name2,
                flag2,
                capital2,
                region2,
                population2
            );
            
           countryDetails.style.display = "block"
            countryDetails.prepend(backButton)

        })
        
        
        
    });
 };

 regionFilter.addEventListener("change", applyFilters) //() => {
    //const selectedCatergory = regionFilter.value
    //const filteredRegion =
    //allCountries.filter((country) => { return country.region === selectedCatergory 
    // });
       //displayCountries(filteredRegion);
    //});


    function applyFilters(){
        const selectedRegion = regionFilter.value;
         const input = searchInput.value;
        
        
        const filteredCountries =
            allCountries.filter((country) => {
            const nameMatch = country.name.toLowerCase().includes(input.toLowerCase());
            const capitalMatch = 
            country.capital?.toLowerCase().includes(input.toLowerCase());

            const regionMatch = selectedRegion === "" || country.region === selectedRegion;

            return (nameMatch || capitalMatch) && regionMatch
            
            
        });

        if(sortFilter.value === "high"){
                filteredCountries.sort((a,b) => b.population - a.population)
            }

            else if(sortFilter.value === "low"){
                filteredCountries.sort((a,b) => a.population - b.population)
            }

           displayCountries(filteredCountries)
    }

    //SORT FILTER

    sortFilter.addEventListener("change", applyFilters)//() => {

           // if(sortFilter.value === "high"){
              //  filteredCountries.sort((a,b) => b.population - a.population)
           // }

           // else if(sortFilter.value === "low"){
                //filteredCountries.sort((a,b) => a.population - b.population)
            //}
            //displayCountries(filteredCountries)
        //})
    
       //THEME BTN

        const savedTheme = localStorage.getItem("theme");

            /*if(savedTheme === "dark"){
                document.body.classList.add("dark");
                themeBtn.textContent = "Light Mode"
            }*/

       themeBtn.addEventListener("click",() => {
            document.body.classList.toggle("dark")

            if(document.body.classList.contains("dark")){
                themeBtn.textContent = "Light Mode"
                localStorage.setItem("theme", "dark")
            }

            else{
                themeBtn.textContent = "Dark Mode";
                localStorage.setItem("theme", "light")
            }

            
       })
 
 

 

 
