let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});
function generateAdvice(){
let url = 'https://api.api-ninjas.com/v1/advice'
let adviceText = document.querySelector(".adviceText")
fetch(url,{
headers: {
'X-Api-Key': 'FxIIfne1F11VDaFrvODTcg==t7fkU4TSrkUw5VVA'
}
})
.then(response => response.json())
.then(data => {
adviceText.innerHTML = data.advice;
});
}





