// ===============================
// Плавкое появление элементов
// ===============================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.15
});

document.querySelectorAll(".card,.gallery img,.steps div")
.forEach(el=>observer.observe(el));


// ===============================
// Плавый скролл
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        const href=this.getAttribute("href");

        if(href.length>1){

            e.preventDefault();

            document.querySelector(href).scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// ===============================
// Lightbox
// ===============================

const images=document.querySelectorAll(".gallery img");

const overlay=document.createElement("div");

overlay.className="lightbox";

overlay.innerHTML='<img>';

document.body.appendChild(overlay);

const bigImage=overlay.querySelector("img");

images.forEach(img=>{

img.onclick=()=>{

overlay.classList.add("active");

bigImage.src=img.src;

}

});

overlay.onclick=()=>{

overlay.classList.remove("active");

};


// ===============================
// Кнопка вверх
// ===============================

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.className="top-btn";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topButton.classList.add("show");

}else{

topButton.classList.remove("show");

}

});

topButton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ===============================
// Изменение Header
// ===============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>40){

header.style.background="#111";

header.style.boxShadow="0 10px 30px rgba(0,0,0,.25)";

}else{

header.style.background="rgba(22,22,22,.92)";

header.style.boxShadow="none";

}

});


// ===============================
// Анимация Hero
// ===============================

window.addEventListener("load",()=>{

document.querySelector(".hero-content").animate([

{

opacity:0,

transform:"translateY(60px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:1200,

fill:"forwards"

});

});
