function homePageAnimation(){
    gsap.set('.slidesm',{scale: 10})

var t1 = gsap.timeline({
    scrollTrigger:{
        trigger:'.home',
        start: 'top top',
        end:'bottom bottom',
        scrub: 2,
    },
})

t1.to('.vdodiv',{
    '--clip': "0%",
    ease: Power2,  
},'a')
t1.to('.slidesm',{
    scale:1,
    ease: Power2
    
},'a')

t1.to('.lft',{
    xPercent: -10,
    ease: Power2,
    stagger: 0.1
    
},'b')

t1.to('.rgt',{
    xPercent: 10,
    ease: Power2,
    stagger: 0.1
},'b')

t1.to('.p1h',{
    yPercent: -10,
    scale:1,
    stagger:0.9,
    opacity: 1,
},'b')
}
function realPageAnimation(){
    gsap.to('.slide',{
    scrollTrigger:{
        trigger: '.real',
        start:'top top',
        end: 'bottom bottom',
        scrub: 2,
    },
    xPercent: -310,
    ease: Power4
})
}
function blueLayer(){
    gsap.to()
}
function teamAnimation(){
    document.querySelectorAll('.listelem')
    .forEach((el) => {
   el.addEventListener('mousemove', function(dets){
    
    gsap.to(this.querySelector('.picture'),{
        opacity: 1,
        x: gsap.utils.mapRange(0, window.innerWidth, -200, 200, dets.clientX),
        ease: Power4, 
        duration: .5})
   })


   el.addEventListener('mouseleave', function(dets){
    gsap.to(this.querySelector('.picture'),{opacity: 0, ease: Power4, duration: .5})
   })
})

}
function txtAnimation(){
    
var clutter ="";
document.querySelector(".txtpara")
.textContent.split("")
.forEach(function(e){
    if(e === ' ') clutter += `<span>&nbsp;</span>`
   clutter += `<span>${e}</span>`
})
document.querySelector(".txtpara").innerHTML = clutter;


gsap.set(".txtpara span", {opacity: .1})
gsap.to(".txtpara span",{
    scrollTrigger:{
        trigger:'.para',
        start:'top 60%',
        end: '40% center',
        scrub: 1,

    },
    color: 'blue',
    opacity: 1,
    stagger: 1,
    ease: Power4,
})

var clutter ="";
document.querySelector(".txtrara")
.textContent.split("")
.forEach(function(e){
    if(e === ' ') clutter += `<span>&nbsp;</span>`
   clutter += `<span>${e}</span>`
})
document.querySelector(".txtrara").innerHTML = clutter;

gsap.set(".txtrara span", {opacity: .1})
gsap.to(".txtrara span",{
     scrollTrigger:{
        trigger:'.para',
        start:'40% center',
        end: 'bottom center',
        scrub: 1,
    },
    color: 'blue',
    opacity: 1,
    stagger: 1,
    ease: Power4,

})

}
function loco(){
    (function () {
        const locomotiveScroll = new LocomotiveScroll();
    })();
}
function capsuleAnimation(){
    gsap.to('.capsule2',{
        scrollTrigger:{
            trigger:'.capsules',
            start:"top 40%",
            end: "bottom bottom",
            scrub: 1,
        },
        y: 0,
        rotation: -16,
        ease: Power4,
        duration: 2
        
    })
    gsap.to('.capsule1',{
        scrollTrigger:{
            trigger:'.capsules',
            start:"top 45%",
            end: "70% bottom",
            scrub: 1,

        },
        y: 0,
        rotation: -16,
        ease: Power4,
        
    })
}
function bgAnimation(){
    
document.querySelectorAll(".section")
.forEach((e) => {
    ScrollTrigger.create({
        trigger: e,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        onEnter:() => {
            document.body.setAttribute('theme',e.dataset.color)
        },
        onEnterBack:() => {
            document.body.setAttribute('theme',e.dataset.color)
            
        }

    })
})

}

loco()
txtAnimation()
teamAnimation()
realPageAnimation()
homePageAnimation()
capsuleAnimation()
bgAnimation()