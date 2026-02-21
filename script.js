// Floating particles
for(let i=0;i<25;i++){
    let particle = document.createElement("div");
    particle.style.position="fixed";
    particle.style.width="6px";
    particle.style.height="6px";
    particle.style.background="gold";
    particle.style.borderRadius="50%";
    particle.style.left=Math.random()*100+"vw";
    particle.style.top=Math.random()*100+"vh";
    particle.style.opacity="0.6";
    particle.style.animation="float 8s linear infinite";
    document.body.appendChild(particle);
}

function celebrate(){
    alert("You Will Rock Your 12th Board Exams! 🔥✨");
}