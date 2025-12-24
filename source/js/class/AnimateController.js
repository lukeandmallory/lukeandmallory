import Controller from "properjs-controller";
import * as core from "../core";
import gsap from "gsap";
import Flip from "gsap/Flip";
import CustomEase from "gsap/CustomEase";
import SplitText from "gsap/SplitText";
import { linear } from "properjs-easing";


/**
 *
 * @public
 * @global
 * @class AnimateController
 * @param {Element} element The dom element to work with.
 * @classdesc Handle scroll events for a DOMElement.
 *
 */
class AnimateController extends Controller {
    constructor ( elements ) {
        super();

        this.elements = elements;

        gsap.registerPlugin( SplitText);

        this.appTransitionIn = this.transitionIn.bind( this );
        this.customEase = CustomEase.create("customEase", core.config.CustomEase);
        this.featured =  document.querySelectorAll(".js-featured-img");
        this.information = document.querySelector(".js-information");
        this.split; 
        this.splits;

        this.mallory = document.querySelector(".js-logo-m");
        this.luke = document.querySelector(".js-logo-l");

        this.LogoTop = document.querySelector(".js-logo-top");  
        this.LogoAmpersand = document.querySelector(".js-logo-ampersand");     
        this.LogoBottom = document.querySelector(".js-logo-bottom");

        this.lukePath = this.LogoTop.querySelector("#l");
        this.malloryPath = this.LogoBottom.querySelector("#m"); // Get the first <path>

        core.emitter.on( "app--transition-in", this.appTransitionIn );
        core.emitter.on( "app--resize", this.resize.bind(this) );
        core.emitter.on("app--transition-in", this.ImageCycleTransitionIn.bind(this));
        core.emitter.on("app--transition-out", this.ImageCycleTransitionOut.bind(this));

        this.start();
     
    }


    /**
     *
     * @instance
     * @description Initialize the animation frame
     * @memberof AnimateController
     * @method start
     *
     */
    start () {
        // Call on parent cycle
        this.go(() => {
            this.elements.forEach(( element, i ) => {
                if ( core.util.isElementVisible( element ) ) {
                    this.elements.eq( i ).addClass( "is-animate" );

                } else {
                    this.elements.eq( i ).removeClass( "is-animate" );
                }
            });
        });
    }




    animateText() {
        // If there's an existing split instance, reset it
        if (this.split) {
            this.split.revert(); // Reverts changes and removes added divs
            this.splits.revert(); // Ensure all nested splits are reverted
        }
    
        let textContainer = document.querySelector(".text-container");
        if (!textContainer) return; // Ensure the element exists

        // Create new SplitText instances
        this.split = new SplitText(".text-container", { type: "lines", linesClass: '-masked-text' }); 
        this.splits = new SplitText(".-masked-text", { type: "lines", linesClass: '-masked' });
    
        gsap.to(this.splits.lines, {
            duration: 1,
            y: "0%", // Moves lines up
            ease: this.customEase,
            stagger: 0.005,
            onComplete: () => {
               
            }
        });
    }


     /**
     *
     * @instance
     * @description Initialize the animation on Transition In
     * @memberof AnimateController
     * @method start
     *
     */
     transitionIn(){

        this.animateText();

        // Set width of Logo Containers 

        let containers = document.querySelectorAll(".js-logo-container");

        containers.forEach(container => {
            let logoWidth = container.children[0].offsetWidth;
            container.style.width= logoWidth + "px";
        });


        if (this.information != null){

            let height = this.LogoTop.parentElement.offsetHeight;

            let paddingTop = this.LogoTop.parentElement.offsetTop;
            
            // Get total height including padding-top
            let totalHeight = height + (paddingTop * 4);

            if (core.util.getOrientation() == "landscape"){
                totalHeight = height + (paddingTop * 2);
                let logoHeight = height + paddingTop;

                this.information.style.paddingTop = `${logoHeight}px`;
                
            }else{
                this.information.style.paddingTop = `${totalHeight}px`;
                
            }

            this.information.style.paddingBottom = `${totalHeight}px`;
            
        }
        

        // Measurments
        // Get bounding box of the first path
        const pathWidth = this.lukePath.getBoundingClientRect().width;;
        const malloryPathWidth = this.malloryPath.getBoundingClientRect().width;;

        // Get the full width of the SVG
        const svgWidth = this.luke.getBoundingClientRect().width;
        const mallorySvgWidth = this.mallory.getBoundingClientRect().width;

        // Calculate the width
        const clipRight = svgWidth - pathWidth;
        const shiftRight = mallorySvgWidth - malloryPathWidth;



        if ( !document.documentElement.classList.contains("is-home-page") && !document.documentElement.classList.contains("is-information-page") ) { 

            

            // If on page load 
            if ( document.documentElement.classList.contains("initialized") ){

                gsap.set(this.mallory, { x: shiftRight });

                gsap.set(this.luke, { clipPath: `inset(0px ${clipRight}px 0px 0px)` });
                
                gsap.to([this.LogoTop, this.LogoAmpersand, this.LogoBottom], { 
                    y: 0, 
                    duration: 0.6, 
                    ease: this.customEase, 
                    stagger: 0.1
                });
                
                document.documentElement.classList.remove("initialized");

                return

            }


            // If on page transition 
            gsap.to( [this.mallory], { x: shiftRight, duration: 0.6, ease: this.customEase});

            // Animate clipPath using GSAP in pixel-based values
            gsap.to(this.luke, { 
                clipPath: `inset(0px ${clipRight}px 0px 0px)`, // Moves from left to right
                duration: 0.6,
                ease: this.customEase
            });

         
          
        }else{


            if(window.innerWidth <=999){

                gsap.set(this.mallory, { x: shiftRight });

                gsap.set(this.luke, { clipPath: `inset(0px ${clipRight}px 0px 0px)` });

            }

      
            // if on page load 
            if ( document.documentElement.classList.contains("initialized") ){

                gsap.to([this.LogoTop, this.LogoAmpersand, this.LogoBottom], { 
                    y: 0, 
                    duration: 0.6, 
                    ease: this.customEase, 
                    stagger: 0.1
                });

                document.documentElement.classList.remove("initialized");

                return
            }


            // If on page transition

            if(window.innerWidth >=1000){

                gsap.to( [this.mallory], { x: 0, duration: 0.6, ease: this.customEase});
            
                gsap.to([this.luke], { 
                    clipPath: "inset(0px 0px 0px 0px)", // Moves from left to right
                    duration: .6,
                    ease: this.customEase
                });

            }
          
        }



        //Animate Intro Mask Reveal Elements
        this.introMask = core.dom.body.find(".js-animate-intro");

        setTimeout(() => {

            if (this.introMask.length > 0 ){

                this.introMask.forEach(( element, i ) => {
                    let delay = i * .01;
                    let maskedElement = element.querySelectorAll(".-masked");
                    gsap.to( maskedElement , {duration: 2, delay: delay, ease:"expo.out", y: 0, stagger: .05 });
                });
            }
        }, 24000);
     



        // Animate Intro Fade Elements
        this.introFade = document.querySelectorAll(".js-animate-intro-fade");

        if (this.introFade.length > 0 ){
      
            this.introFade.forEach((element, i) => {
                const delay = i === (this.introFade.length - 1) ? 1 : i * 0.05;
                const fadeElements = element.querySelectorAll(".-fade-item");
              
                if (fadeElements.length > 0) {
                  gsap.to([...fadeElements], {
                    duration: 2,
                    delay: delay,
                    opacity: 1,
                    stagger: 0.02
                  });
                }
              });
        }

        
           
    }      


    
    ImageCycleTransitionIn() {
        const revealEls = document.querySelectorAll(".js-reveal");
        if (!revealEls.length) return;
    
        let duration = 0.2;
        if (!document.documentElement.classList.contains("initialized")) {
            duration = 0;
        }
    
        gsap.fromTo(revealEls, 
            { scale: 0 },
            {
                scale: 1,
                duration: 0.6,
                ease: this.customEase,
                delay: duration,
                onComplete: () => {
                    if (this.imageCycleTimeout) return;
    
                    const images = document.querySelectorAll(".js-featured-img");
                    let index = 0;
                    this.cycleImages(images, index);
                }
            }
        );
    
        if (!document.documentElement.classList.contains("is-information-page")) return;
    }
    



    resize(){

        if (this.featured != null){
            if (this.featured != null){
                this.featured.forEach(( element, i ) => {
                    element.style.paddingTop = `${window.innerHeight}px`;
                });
                
            }
        }


        if (this.information != null){

            let height = this.LogoTop.parentElement.offsetHeight;

            let paddingTop = this.LogoTop.parentElement.offsetTop;
            
            // Get total height including padding-top
            let totalHeight = height + (paddingTop * 4);

            if (core.util.getOrientation() == "landscape"){
                totalHeight = height + (paddingTop * 2);
                let logoHeight = height + paddingTop;

                this.information.style.paddingTop = `${logoHeight}px`;
                
            }else{
                this.information.style.paddingTop = `${totalHeight}px`;
                
            }

            this.information.style.paddingBottom = `${totalHeight}px`;
            
        }


        // Not on load 
        if (!document.documentElement.classList.contains("initialized") || !document.body.classList.contains("is-inactive") ){


                //  // Cleanup: Reset text to its original state
    
                if (this.split) {
                    this.split.revert(); // Reverts changes and removes added divs
                    this.splits.revert(); // Ensure all nested splits are reverted
                    this.split = null;
                    this.splits = null;
                }


                // Measurments
                // Get bounding box of the first path
                const pathWidth = this.lukePath.getBoundingClientRect().width;;
                const malloryPathWidth = this.malloryPath.getBoundingClientRect().width;;

                // Get the full width of the SVG
                const svgWidth = this.luke.getBoundingClientRect().width;
                const mallorySvgWidth = this.mallory.getBoundingClientRect().width;

                // Calculate the width
                const clipRight = svgWidth - pathWidth;
                const shiftRight = mallorySvgWidth - malloryPathWidth;


                if ( !document.documentElement.classList.contains("is-home-page") && !document.documentElement.classList.contains("is-information-page") ) { 

                    gsap.set(this.mallory, { x: shiftRight });

                    gsap.set(this.luke, { clipPath: `inset(0px ${clipRight}px 0px 0px)` });

                }else if(window.innerWidth <=999){

                    gsap.set(this.mallory, { x: shiftRight });

                    gsap.set(this.luke, { clipPath: `inset(0px ${clipRight}px 0px 0px)` });

                }else{

                    gsap.set(this.mallory, { x: 0 });

                    gsap.set(this.luke, { clipPath: `inset(0px ${0}px 0px 0px)` });
                }            

        }
        
    }

    




 cycleImages(images, index = 0) {
    if (!images || images.length === 0) return;
    if (this.shouldStopCycle) {
        return;
    }

    let nextIndex = (index + 1) % images.length;

    // Make current image inactive
    gsap.to(images[index], { opacity: 0, duration: 0, ease: "none" });
    images[index].style.zIndex = -1;

    // Make next image active
    images[nextIndex].style.zIndex = 1;
    gsap.to(images[nextIndex], { opacity: 1, duration: 0, ease: "none" });

    // Continue cycle
    this.imageCycleTimeout = setTimeout(() => this.cycleImages(images, nextIndex), 400);
}



    ImageCycleTransitionOut() {
        if (!document.documentElement.classList.contains("is-home-page")) return;
    
        //Clear the cycleImages timeout to stop animation loop
        if (this.imageCycleTimeout) {
            clearTimeout(this.imageCycleTimeout);
            this.imageCycleTimeout = null;
        }
    
        // Optionally reset all images to default state
        const images = document.querySelectorAll(".js-featured-img");
        const featured = document.querySelector(".js-featured");

        const tl = gsap.timeline({

          });
      
          tl.to(images, { opacity: 0, duration: .8, ease: "none" })
            .to(featured, { y: -30, duration: .8, ease: this.customEase }, "-=.8");

          

    }

   


    /**
     *
     * @instance
     * @description Stop the animation frame
     * @memberof AnimateController
     * @method destroy
     *
     */
    destroy() {
        // Remove event listeners
        core.emitter.off("app--transition-in", this.appTransitionIn);
        core.emitter.off("app--resize-debounced", this.resize.bind(this));
        core.emitter.off("app--transition-out", this.ImageCycleTransitionOut.bind(this));
        core.emitter.off("app--transition-in", this.ImageCycleTransitionIn.bind(this));
    
        // Clear GSAP animations
        gsap.killTweensOf(".text-container");
        gsap.killTweensOf(".-masked-text");
        gsap.killTweensOf(".revealed-image");
        gsap.killTweensOf(".js-featured-img");
        gsap.killTweensOf(".js-animate-intro");
        gsap.killTweensOf(".js-animate-intro-fade");
    
        // Stop any ongoing image cycling
        if (this.imageCycleTimeout) {
            clearTimeout(this.imageCycleTimeout);
            this.imageCycleTimeout = null;
        }
    
        // Stop parent controller from running
        this.stop();
    }
}



/******************************************************************************
 * Export
*******************************************************************************/
export default AnimateController;


