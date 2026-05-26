// gsap.to("#box1", {
//     x: 1200,
//     duration: 2,
//     // ease: "elastic",
//     // repeat: -1,
//     delay:1,
//     // yoyo: true,
//     rotate:360,
//     backgroundColor: "blue",
//     borderRadius:"80%",
//     scale:0.3
// });

// gsap.to("#box2", {
//     x: 500,
//     y:500,
//     duration: 2,
//     // ease: "elastic",
//     // repeat: -1,
//     delay:1,
//     // yoyo: true,
//     rotate:360,
//     backgroundColor: "yellow",
//      borderRadius:"20%",
//      scale:0.5
// });


// // EG 2

// gsap.from("h1",{
//     color:"green",
//     opacity:0,
//     duration:3,
//     delay:1,
//     y:30,
//     repeat:-1,
//     // repeatDelay:2,
//     // ease:"bounce",
//     // stagger:1,
//     stagger:-1,
//     yoyo:true
// })

// gsap.to(".box",{
//     x:1200,
//     duration:3,
//     // ease:"elastic",

//     delay:1,
//     repeat:-1,
//     yoyo:true,
//     rotate:360,
//     borderRadius:"50%",
//     scale:0.5
// })


var tl = gsap.timeline();
tl.from("h2",{
    y:-20,
    opacity:0,
    duration:1,
    delay:0.5
})
tl.from(".links h4",{
    y:-20,
    opacity:0,
    duration:1,
    stagger:0.5
})
tl.from("h1",{
    y:-20,
    opacity:0,
    duration:1,
    scale:0.2
})