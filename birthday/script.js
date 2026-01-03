function openCard(){
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("card").classList.remove("hidden");
    document.getElementById("music").play();
}

function openCake(){
    document.getElementById("card").classList.add("hidden");
    document.getElementById("cake").classList.remove("hidden");
}

function cutCake(){
    // hide flame smoothly
    document.getElementById("flame").style.opacity = "0";

    // cut cake
    document.getElementById("cakeBox").classList.add("cut");

    // show wish + celebration
    setTimeout(() => {
        document.getElementById("wish").classList.add("show");
        celebrate();
    }, 700);
}

function celebrate(){
    for(let i=0;i<40;i++){
        let c = document.createElement("div");
        c.className = "confetti";
        c.style.left = Math.random()*100 + "vw";
        c.style.background = `hsl(${Math.random()*360},100%,60%)`;
        c.style.animationDuration = (2 + Math.random()*2) + "s";
        document.body.appendChild(c);

        setTimeout(()=>c.remove(),3000);
    }
}
