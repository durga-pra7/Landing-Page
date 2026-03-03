const btn = document.getElementById("colorBtn");

btn.addEventListener("click", () => {
    document.body.style.background = 
        `linear-gradient(135deg, 
        #${Math.floor(Math.random()*16777215).toString(16)}, 
        #${Math.floor(Math.random()*16777215).toString(16)})`;
});