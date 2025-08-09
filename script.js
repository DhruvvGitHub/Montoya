function loadingAnimation(){
  var tl = gsap.timeline()

  tl
  .to("#loader",{
    width: "100vw",
    height: "100vh",
    delay: 0.5,
    duration: 0.7
  })
  .to("#loader",{
    opacity: 0
  })
  .to("#page1",{
    opacity: 1
  })
  .from(".title .letter h1",{
    y: 500,
    stagger: 0.1,
    delay: 0.2
  })
  .from("#page1 #mainbox #upper h5",{
    opacity: 0
  })
  .from("#page1 #mainbox #lower .hoverdiv i",{
    y: 100
  },"a")
  .from("#page1 #mainbox #lower .hoverdiv h5",{
    y: 100
  },"a")
}
loadingAnimation()


function menuBarAnimation() {
  var openBtn = document.querySelector("#navbar .open");
  var closeBtn = document.querySelector("#navbar .close");
  var menu = document.querySelector("#menubar");

  openBtn.addEventListener("click", function () {
    var tl = gsap.timeline()

    tl
      .to(openBtn, {
        opacity: 0
      }, "a")
      .to(closeBtn, {
        display: "block"
      }, "a")
      .to(menu, {
        display: "block",
        delay: -1
      })
      .to(menu, {
        opacity: 1,
        delay: -0.3
      })
      .from(".txt h1", {
        y: 200,
        stagger: 0.1,
      })
      .from(".txt h5", {
        y: 150,
        delay: -0.2
      });
  });

  closeBtn.addEventListener("click", function () {

    var timeline = gsap.timeline()

    timeline
      .to(".txt h1", {
        y: -200,
        stagger: 0.1,
      })
      .to(".txt h5", {
        y: -150,
        delay: -0.2
      })
      .to(closeBtn, {
        display: "none"
      }, "a")
      .to(openBtn, {
        opacity: 1
      }, "a")
      .to(menu, {
        opacity: 0,
        delay: -0.5
      })
      .to(menu, {
        display: "none"
      })
  });
}
menuBarAnimation();


function hoverdivAnimation() {
  var hoverdiv = document.querySelectorAll(".hoverdiv");

  hoverdiv.forEach(function (hd) {
    var h5 = hd.querySelectorAll("h5");

    hd.addEventListener("mouseenter", function () {
      h5.forEach(function () {
        gsap.to(h5, {
          y: -22,
          duration: 0.3,
        });
      })
    });

    hd.addEventListener("mouseleave", function () {
      h5.forEach(function () {
        gsap.to(h5, {
          y: 0,
          duration: 0.3,
        });
      })
    });
  });
}
hoverdivAnimation();



function titleAnimation() {
  var title = document.querySelectorAll("#page1 #mainbox #upper .title .letter");

  title.forEach(function (ttl) {
    title.forEach(function (ttl) {
      ttl.addEventListener("mouseenter", function () {

        var h1 = this.querySelector("h1"); 
        gsap.to(h1, {
          scaleY: 1.3,
          duration: 0.5,
        });
      });
    });

    title.forEach(function (ttl) {
      ttl.addEventListener("mouseleave", function () {
        var h1 = this.querySelector("h1");

        gsap.set(h1, { transformOrigin: "bottom" });
        gsap.to(h1, {
          scaleY: 1,
          duration: 0.5,
        });
      });
    });

  });


}
titleAnimation();



function mousefollower() {
  document.addEventListener("mousemove", function (event) {
    gsap.to(".cursor", {
      left: event.x,
      top: event.y,
    });
  });
}
mousefollower();



function pagesAnimation() {
  var pages = document.querySelectorAll(".pagee");

  pages.forEach(function (page) {
    gsap.to(page, {
      scale: 0.8,
      filter: 'blur(5px)',
      scrollTrigger: {
        trigger: page,
        scroller: "body",
        start: "83% 75%",
        end: "83% 10%",
        // markers: true,
        scrub: 2,
      }
    });
  });
}
pagesAnimation()



function page7TextReveal() {
  var h5 = document.querySelector("#page7 .text h5");
  var h5Text = h5.textContent;
  var splittedh5Text = h5Text.split(" ");

  var clutter = "";
  splittedh5Text.forEach(function (word, index) {
    if (index !== 0) {
      clutter += " ";
    }
    clutter += `<span>${word}</span>`;
  });
  h5.innerHTML = clutter;

  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: "h5 span",
      scroller: "body",
      // markers: true,
      start: "50% 70%",
      end: "50% 50%",
      scrub: 2,
    },
  });

  tl.to(".text h5 span", {
    color: "white",
    stagger: 0.5,
  });
}
page7TextReveal();




function page7Text2Reveal() {
  var h5 = document.querySelector("#page7 .text2 h5");
  var h5Text = h5.textContent;
  var splittedh5Text = h5Text.split(" ");

  var clutter = "";
  splittedh5Text.forEach(function (word, index) {
    if (index !== 0) {
      clutter += " ";
    }
    clutter += `<span>${word}</span>`;
  });
  h5.innerHTML = clutter;

  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: "h5 span",
      scroller: "body",
      // markers: true,
      start: "50% 70%",
      end: "50% 50%",
      scrub: 2,
    },
  });

  tl.to(".text2 h5 span", {
    color: "white",
    stagger: 0.5,
  });
}
page7Text2Reveal();



function page7HoverAnimation() {
  var button = document.querySelector(".button");
  var text = document.querySelectorAll(".button h5");

  button.addEventListener("mouseenter", function () {
    text.forEach(function (txt) {
      gsap.to(text, {
        y: -30,
        duration: 0.2,
      });
    });
  });

  button.addEventListener("mouseleave", function () {
    text.forEach(function (txt) {
      gsap.to(text, {
        y: 0,
        duration: 0.2,
      });
    });
  });
}
page7HoverAnimation();



function page7HeadingReveal() {
  var heads = document.querySelectorAll("#page7 .heading h1");

  heads.forEach(function () {
    gsap.to("#page7 .heading h1", {
      color: "white",
      stagger: 1,
      scrollTrigger: {
        trigger: ".heading h1",
        scroller: "body",
        start: "60% 75%",
        end: "60% -60%",
        // markers: true,
        scrub: 2,
      },
    });
  });
}
page7HeadingReveal();



function page7LowerAnimation() {
  var lowerDiv = document.querySelectorAll("#page7 #lower")

  lowerDiv.forEach(function(){

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".lower-div",
        scroller: "body",
        // markers: true,
        start: "50% 70%",
        end: "50% 60%",
      }
    })

    tl
    .from(".lower-div i", {
      y: 150,
    })
    .from(".lower-div h5", {
      y: 150,
    })
    .from(".lower-div h6", {
      y: 150,
    })
  })
}
page7LowerAnimation()

 


function lowerTitleAnimation() {
  var titlee = document.querySelectorAll("#footer #mainbox .text .letter");

    titlee.forEach(function (ttl) {
      ttl.addEventListener("mouseenter", function () {

        var h1 = this.querySelector("h1"); 
        gsap.to(h1, {
          scaleY: 1.3,
          duration: 0.5,
        });
      });


    titlee.forEach(function (ttl) {
      ttl.addEventListener("mouseleave", function () {
        var h1 = this.querySelector("h1");

        gsap.to(h1, {
          scaleY: 1,
          duration: 0.5,
        });
      });
    });

  });


}
lowerTitleAnimation();



function footerHoverAnimation() {
  var hoverdiv = document.querySelector("#footerr #left");

  hoverdiv.addEventListener("mouseenter", function () {
    var tl = gsap.timeline();

    tl.to(
      "#footerr #left #first",
      {
        y: -25,
        duration: 0.3,
      },
      "a"
    ).to(
      "#footerr #left #second",
      {
        y: -25,
        duration: 0.3,
      },
      "a"
    );
  });

  hoverdiv.addEventListener("mouseleave", function () {
    var tl = gsap.timeline();

    tl.to(
      "#footerr #left #first",
      {
        y: 0,
        duration: 0.3,
      },
      "a"
    ).to(
      "#footerr #left #second",
      {
        y: 0,
        duration: 0.3,
      },
      "a"
    );
  });
}
footerHoverAnimation();


function toTop() {
  var top = document.querySelector("#footer #footerr #left");

  top.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

}
toTop()