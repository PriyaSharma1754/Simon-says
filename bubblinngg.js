let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function(){
    let item = document.createElement("li");
    item.innerText = inp.value;
    // console.log(inp.value);

    let delbtn = document.createElement("button");
    delbtn.innerText ="delete";
    delbtn.classList.add("deleted");

    item.appendChild(delbtn);
    ul.appendChild(item);
    inp.value = "";
});
ul.addEventListener("click", function(event){
    if(event.target.nodeName == "BUTTON") {
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("delete");
    }
});




// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelectorAll("li");

// div.addEventListener("click", function(){
//     console.log("div was clicked");
// });

// ul.addEventListener("click", function(event){
//     event.stopPropagation();
//     console.log("ul was clicked");
// });

// for(li of lis){
//     li.addEventListener("click", function(event){
//     event.stopPropagation();
//         console.log("li was clicked");
//     });
// }

