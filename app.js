gsap.to("#nav", {
    backgroundColor: "#000",
    duration: 0.5,
    height: "110px",
    scrollTrigger: {
      trigger: "#nav",
      scroller: "body",
      // markers:true,
      start: "top -10%",
      end: "top -11%",
      scrub: 1,
    },
});
  
gsap.to("#main", {
    backgroundColor: "#000",
    scrollTrigger: {
      trigger: "#main",
      scroller: "body",
      // markers: true,
      start: "top -25%",
      end: "top -70%",
      scrub: 2,
    },
});

var curser = document.querySelector('#curser')
document.addEventListener('mousemove',function(dets){
    curser.style.left = dets.x+30 + 'px';
    curser.style.top = dets.y + 'px';
});
var curserBlur = document.querySelector('#curser-blur')
document.addEventListener('mousemove',function(dets){
    curserBlur.style.left = dets.x -200 + 'px';
    curserBlur.style.top = dets.y -200 + 'px';
});

gsap.from("#about-us img,#about-in", {
  y: 90,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: "#about-us",
    scroller: "body",
    // markers:true,
    start: "top 70%",
    end: "top 65%",
    scrub: 2,
  },
});
gsap.from("#about-us img", {
  scale: 0.8,
  duration: 1,
  // stagger: 0.1,
  scrollTrigger: {
    trigger: "#about-us img",
    scroller: "body",
    // markers:false,
    start: "top 70%",
    end: "top 65%",
    scrub: 2,
  }
});






gsap.from(".card", {
  scale: 0.8,
  duration: 1,
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".card",
    scroller: "body",
    // markers:false,
    start: "top 70%",
    end: "top 65%",
    scrub: 2,
  }
});


var h4 = document.querySelectorAll('#nav h4 ,img ,button');
h4.forEach(function(elem){
  elem.addEventListener('mouseenter',function(){
    curser.style.scale = 3;
    curser.style.border = '1px solid #fff';
    curser.style.borderRadius = '50%';
    curser.style.background = 'transparent';
  })
});
var h4 = document.querySelectorAll('#nav h4 ,img ,button');
h4.forEach(function(elem){
  elem.addEventListener('mouseleave',function(){
    curser.style.scale = 1;
    curser.style.border = '0px solid #95c11e';
    curser.style.borderRadius = '50%';
    curser.style.background = '#95c11e';
    curser.transition =" all linear 0.0s";
  })
});

gsap.from("#colon1", {
  x:-100,
  y:-100,
  scrollTrigger: {
    trigger: "#colon1",
    scroller: "body",
    // markers:false,
    start: "top 55%",
    end: "top 45%",
    scrub: 4,
  }
});
gsap.from("#colon2", {
  y: 100,
  x: 100,
  scrollTrigger: {
    trigger: "#colon1",
    scroller: "body",
    // markers:true,
    start: "top 55%",
    end: "top 45%",
    scrub: 4,
  },
});

let paragraphs = document.querySelectorAll(".text-container p");
let index = 0;

function showNextParagraph(){
  paragraphs.forEach((p, i) => {
  p.classList.remove("active");
  });
  paragraphs[index].classList.add("active");
  index = (index + 1) % paragraphs.length;
}
setInterval(showNextParagraph, 5000); // Change every 3 seconds

document.addEventListener("mousemove", (event) => {
let centerX = window.innerWidth / 2; // Center of screen
let moveAmount = (event.clientX - centerX) / 40; // Small shift based on cursor

paragraphs.forEach((p) => {
  if (p.classList.contains("active")){
    p.style.transform = `translateX(${moveAmount}px)`;
  }
});
});

gsap.from("#page4 h1", {
  y: 50,
  scrollTrigger: {
  trigger: "#page4 h1",
  scroller: "body",
  // markers:true,
  start: "top 75%",
  end: "top 70%",
  scrub: 3,
  },
});

const slides = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.dots');
let currentIndex = 0;

slides.forEach((_, index) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => moveToSlide(index));
  dotsContainer.appendChild(dot);
});

function moveToSlide(index){
  document.querySelector('.dot.active').classList.remove('active');
  dotsContainer.children[index].classList.add('active');
  document.querySelector('.slides').style.transform = `translateX(-${index * 100}%)`;
  currentIndex = index;
}

function autoSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  moveToSlide(currentIndex);
}
setInterval(autoSlide, 4000);

gsap.from("#page5", {
  y: 90,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
  trigger: "#page5",
  scroller: "body",
  // markers:true,
  start: "top 70%",
  end: "top 65%",
  scrub: 2,
  },
});

gsap.from("#green-box", {
  y: 90,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
  trigger: "#green-box",
  scroller: "body",
  // markers:true,
  start: "top 70%",
  end: "top 65%",
  scrub: 2,
  },
});
