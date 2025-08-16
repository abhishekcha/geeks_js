let form=document.querySelector("#form");
let div=document.querySelector("#div");
let p=document.querySelector("#p");
form.addEventListener("click",()=>{
    alert("form clicked");
});
p.addEventListener("click",()=>{
    alert("para clicked");
});
div.addEventListener("click",()=>{
    alert("div clicked")
});
// if you  write true in 3 argument then know as caturing.
