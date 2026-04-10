const ApiURL = "https://dog.ceo/api/breed/affenpinscher/images/random"

const obtenerData = async () =>{
    try {
        const response = await fetch(ApiURL)
        const dataFinal = await response.json()
        renderData(dataFinal)
    } catch (error) {
        console.log(error)
    }
}
obtenerData()

function renderData(apiResponse){

     console.log(apiResponse)
    const toInsert = document.createElement("div")
        toInsert.innerHTML =
        `<article>
            <img src="${apiResponse.message}" alt="dog"
        </article>`
        toInsert.classList.add("otra")
        document.body.append(toInsert)

    }
