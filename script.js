function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.innerHTML = "❤️";

    corazon.classList.add("corazon");

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(corazon);


    setTimeout(()=>{

        corazon.remove();

    },6000);

}


setInterval(crearCorazon,500);