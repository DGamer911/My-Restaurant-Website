let btn = document.querySelector("#btn")



btn.addEventListener("click", function(){
    let description = document.querySelector("#enteredDescription")
let name = document.querySelector("#enteredName")
    let descriptionValue = document.querySelector("#description").value
let nameValue = document.querySelector("#name").value
    if (descriptionValue !== ""&& nameValue !=="" && descriptionValue.length >=10 && nameValue.length >=3){
        alert("Review Submitted")
        description.innerHTML = descriptionValue
        name.innerHTML = nameValue
        
    }
    else if(descriptionValue.length < 10 || nameValue.length < 3){
        alert("Review must be at least 10 characters and Name at least 3 characters")
    }
    else if(descriptionValue == "" || nameValue == "" ){
        alert("Please fill all fields")
    }


})

cart = 0

let button = document.querySelectorAll("button")
button.forEach(button => {
    button.addEventListener("click", function() {
        cart++
        alert("You have " + cart + " items in your cart")
    })})

