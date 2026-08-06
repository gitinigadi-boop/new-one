function openLetter() {
    document.getElementById("envelope").classList.add("open");
    heartBlast();
}

function heartBlast(){

    for(let i=0;i<25;i++){

        const heart=document.createElement("div");

        heart.className="blast";

        heart.innerHTML="❤️";

        heart.style.left="50%";
        heart.style.top="50%";

        heart.style.setProperty("--x",(Math.random()*400-200)+"px");
        heart.style.setProperty("--y",(Math.random()*400-200)+"px");

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },1500);
    }

}
