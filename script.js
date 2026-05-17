let cards = document.querySelectorAll(".card-catalog > div")

cards.forEach(function(card){

    let plus = card.querySelector(".add")
    let minus = card.querySelector(".minus")
    let price = card.querySelector(".prise")

    let count = 0
    let basePrice = Number(price.textContent.replace("$", ""))

    plus.addEventListener("click", function(){
        count = count + 1

        price.textContent = (basePrice * count) + "$"
    })

    minus.addEventListener("click", function(){

        if(count > 0){
            count = count - 1
            price.textContent = (basePrice * count) + "$"
        }
    })

})


