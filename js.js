const searchInput = document.getElementById("search-input")
const searchButton = document.getElementById("search-button")
const error = document.getElementById("error")
const results = document.getElementById("results")

searchButton.addEventListener("click", function() {
    error.innerHTML = "";
    results.innerHTML = "";
    let searchValue = searchInput.value;

    if(searchValue === ""){
        error.innerHTML = "Input is required"
    } else {

        let myAPI = new XMLHttpRequest();
        myAPI.open('GET', `https://api.imdbapi.dev/search/titles?query=${searchValue}`);
        myAPI.responseType = "json";
        myAPI.onreadystatechange = function() {
            if (myAPI.readyState === 4 && myAPI.status === 200) {
                if(myAPI.response.titles) {
                    displayData(myAPI.response.titles)
                } else {
                    error.innerHTML = "No results found"
                }
            }
        };
        myAPI.send();

    }
})


function displayData(data) {
    
    for(let i=0; i<data.length; i++){

        let dataContainer = document.createElement("div");
        dataContainer.setAttribute("class", "data-info");

        let title = document.createElement("h2");
        title.innerText = data[i].originalTitle;

        let image = document.createElement("img");
        image.setAttribute("src", data[i].primaryImage.url);
        image.setAttribute("alt", data[i].originalTitle);

        dataContainer.appendChild(title)
        dataContainer.appendChild(image)

        results.appendChild(dataContainer)
    }
}