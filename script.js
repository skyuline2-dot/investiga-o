const musicaFinal = document.getElementById("musicaFinal");
const simba=document.getElementById("simba");
const cozinha = document.getElementById("cozinha");
const continuar = document.getElementById("continuar");
const quarto= document.getElementById("quarto");
const jardim= document.getElementById("jardim");
const mensagem= document.getElementById("mensagem");
const simbaPrisao= document.getElementById("simbaPrisao");
const grades= document.getElementById ("grades")
const telaFinal = document.getElementById("telaFinal");
const introducao = document.getElementById("introducao");
let fase = 1;
continuar.addEventListener("click", function() {
    mensagem.style.display = "none";

    if (fase === 1) {
        cozinha.style.display = "none";
        quarto.style.display = "block";
        fase = 2;

        simba.style.width = "15px";
        simba.style.top = "205px";
        simba.style.left = "350px";

    } else if (fase === 2) {
        quarto.style.display = "none";
        jardim.style.display = "block";
       fase = 3;
        simba.style.width= "10px";
        simba.style.top = "83px";
        simba.style.left= "27px";
    } 
});
simba.addEventListener("click", function() {
console.log("cliquei no Simba, fase =", fase);
    if (fase === 3) {
        console.log("Achei o Simba");
    jogo.style.display = "none";
        introducao.style.display = "none";
    telaFinal.style.display = "block";

    simbaPrisao.style.display = "block";
    
    grades.style.display = "block";

    simbaPrisao.classList.add("girar-prisao");
    musicaFinal.play();
    setTimeout(function() {
    let total = 0;
    const timer = setInterval(function() {
        const extra = document.createElement("img");
        extra.src = "imagens/simbao.png";
        extra.className = "simbaExtra";
        extra.style.left = Math.random() * 90 + "vw";
        extra.style.top = Math.random() * 85 + "vh";
        extra.style.animationDuration = (0.5 + Math.random()) + "s";
        telaFinal.appendChild(extra);

        total++;
        if (total >= 200) {
            clearInterval(timer);
        }
    }, 300);
}, 6000);
} else {
        mensagem.style.display = "block";

        if (fase === 1) {
            mensagem.querySelector("p").textContent =
            "Vc encontrou, mas ele fugiu de novo, tadinho do Tom, se você nao encontra-lo logo ele vai roubar o petisco do tonzinho";
        }

        else if (fase === 2) {
            mensagem.querySelector("p").textContent =
            "coitado do Tom, perdeu o petisco, vc é cabeçuda, encontre o Simba novamente!";
        }
    }
});
