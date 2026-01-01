const buttons = document.querySelectorAll(".button");// select all color buttons
const body = document.querySelector("body");// loop through buttons

buttons.forEach(function(button){
    console.log(button);
    button.addEventListener("click",(e)=>{
   console.log(e);// complete event info
   // change background based on clicked button id
        console.log(e.target)// clicked element
        switch(e.target.id){
            case "grey":
                body.style.backgroundColor = e.target.id;
                break;
            case "white":
                    body.style.backgroundColor = e.target.id;
                break;
            case "blue":
                body.style.backgroundColor = e.target.id;
                break;
            case "yellow":
                body.style.backgroundColor = e.target.id;
                break;
            default:
                body.style.backgroundColor = "white";
        }
    })
})