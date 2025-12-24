import scroller from "./Scroller";
import * as core from "../core";
import gsap from "gsap";
import ScrollToPlugin from "gsap/ScrollToPlugin";
import ScrollTrigger from "gsap/ScrollTrigger";
import CustomEase from "gsap/CustomEase";




/**
 *
 * @public
 * @namespace scrolls
 * @description Executes Scrolls
 * @memberof menus
 *
 */
const scrolls = {

  /**
   *
   * @public
   * @method init
   * @memberof scrolls
   * @description Method initializes intro node in DOM.
   *
   */
  init() {
    gsap.registerPlugin(ScrollToPlugin, ScrollTrigger, CustomEase);

    core.emitter.on("app--scroll-teardown", this.teardown.bind(this));
    core.emitter.on("app--init-scroll", this.scroller.bind(this));
    core.emitter.on("app--resize-debounced", this.reCalc.bind(this));
    core.emitter.on("app--transition-in", this.fadeOnScroll.bind(this));
    core.emitter.on("app--transition-in", this.simpleFadeOnScroll.bind(this));
    core.emitter.on("app--transition-in", this.maskOnScroll.bind(this));

    ScrollTrigger.refresh();

    this.scrolls = null;
    this.scrollTimeout = null;
    this.refreshRequested = false;

    window.scrollTo(0, 0);
  },



  /**
   *
   * @public
   * @method scroller
   * @memberof scrolls
   * @description Detect Device for scroll
   *
   */
  scroller() {
    scroller.on("scroll", (e) => {
      this.scrollEvents(e);
    });
  },



  /**
   *
   * @public
   * @method simpleFadeOnScroll
   * @memberof scrolls
   * @description Simple fade on scroll
   *
   */
  simpleFadeOnScroll() {
    const allElements = Array.from(document.querySelectorAll('.js-simple-stagger-fade'));
    const container = document.querySelector('.js-gallery');
    if (allElements.length === 0) return;

    let elementsInView = core.util.getElementsInView(allElements);
    elementsInView = Array.isArray(elementsInView) ? elementsInView : Array.from(elementsInView);
    const elementsNotInView = allElements.filter(element => !elementsInView.includes(element));
    elementsInView.reverse();

    CustomEase.create("customEase", ".73,0,.21,1");

    gsap.fromTo(container,
      {  y:40 },
      {
        y:0,
        duration: .8,
        ease: "customEase"
      }
    );

    // Immediately fade in elements that are already in view
    gsap.to(elementsInView, {
      duration: 0.6,
      autoAlpha: 1,
      ease: "linear",
      stagger: {
        each: 0.025,
        onComplete() {
          elementsInView.forEach(element => {
            element.classList.add("js-hover-active", "js-post-load");
          });
        },
      },
    });

    // Apply ScrollTrigger to elements that are out of view
    elementsNotInView.forEach(element => {
      gsap.to(element, {
        duration: 0.6,
        autoAlpha: 1,
        ease: "linear",
        scrollTrigger: {
          trigger: element,
          start: "top 90%", // When 90% of the element is in view
          toggleActions: "play none none none",
          once: true, // Ensures animation runs only once
        },
      });
    });
  },



  /**
   *
   * @public
   * @method fadeOnScroll
   * @memberof scrolls
   * @description Fade elements on scroll, animating by row and staggering items in each row.
   *
   */
  fadeOnScroll() {
    const allElements = Array.from(document.querySelectorAll('.js-stagger-fade'));
    if (allElements.length === 0) return;

    // Set all elements to be in the initial position without animation
    let elementsInView = core.util.getElementsInView(allElements);

    gsap.set(elementsInView, { autoAlpha: 0, y: 30 });

    elementsInView = Array.isArray(elementsInView) ? elementsInView : Array.from(elementsInView);
    const elementsNotInView = allElements.filter(element => !elementsInView.includes(element));

    elementsInView.reverse();

    // Helper function to group elements into rows dynamically
    function groupByRow(elements) {
      const rows = [];
      let currentRow = [];
      let lastTop = null;

      elements.forEach(element => {
        const top = element.getBoundingClientRect().top;

        if (lastTop === null) {
          lastTop = top;
        }

        if (Math.abs(top - lastTop) > 5) { // 5px threshold to account for minor variations
          rows.push(currentRow);
          currentRow = [];
          lastTop = top;
        }

        currentRow.push(element);
      });

      if (currentRow.length > 0) {
        rows.push(currentRow);
      }

      return rows;
    }

    // Delay settings
    const fadeItemDelay = 0.02; // Stagger delay between items for fade
    const moveItemDelay = 0.05; // Stagger delay between items for movement
    const rowDelay = 0.1; // Delay between each row starting animation

    // Animate rows in view immediately
    const rowsInView = groupByRow(elementsInView);
    rowsInView.forEach((row, rowIndex) => {
      const tl = gsap.timeline({ delay: rowIndex * rowDelay }); // Row delay

      row.forEach((item, itemIndex) => {
        tl.to(item, {
          duration: 4,
          autoAlpha: 1,
          ease: "power4.out",
          delay: itemIndex * fadeItemDelay, // Stagger each item for fade

        }, 0) // Start at same point in timeline

          .to(item, {
            duration: 4,
            y: 0, // Animate up from y: 30 to y: 0
            ease: "power4.out",
            delay: itemIndex * moveItemDelay, // Stagger each item for movement
          }, "<"); // Start move animation at the same time as fade
      });
    });

  
  },



  /**
   *
   * @public
   * @method maskOnScroll
   * @memberof scrolls
   * @description Animate type on scroll.
   *
   */
  maskOnScroll() {
    this.allMaskElements = Array.from(document.querySelectorAll('.js-mask'));
    if (this.allMaskElements.length < 0) { return }

    let elementsInView = core.util.getElementsInView(this.allMaskElements);
    elementsInView = Array.isArray(elementsInView) ? elementsInView : Array.from(elementsInView);
    const elementsNotInView = this.allMaskElements.filter(element => !elementsInView.includes(element));
    elementsInView.reverse();

    gsap.utils.toArray(elementsInView).forEach((element, index) => {
      gsap.delayedCall(index * 0.2, () => {
        element.classList.add('reveal');
      });
    });

    // Apply ScrollTrigger to elements not in view with stagger
    gsap.utils.toArray(elementsNotInView).forEach((element, index) => {
      ScrollTrigger.create({
        trigger: element,
        start: "top 80%",
        end: "top 20%",
        onEnter: () => {
          gsap.delayedCall(index * 0.01, () => {
            element.classList.add('reveal');
          });
        },
        toggleActions: 'play none none none'
      });
    });
  },



  /**
   *
   * @public
   * @method reCalc
   * @memberof scrolls
   * @description Request to refresh dimension calculations
   *
   */
  reCalc() {
    if (this.scrolls === null) {
      ScrollTrigger.refresh();
      return
    }

    // Check for velocity on scroll before triggering recalc
    this.refreshRequested = true;

    let refresh = () => {
      if (this.refreshRequested && this.scrolls.getVelocity() < 0.01) {
        ScrollTrigger.refresh();
        this.refreshRequested = false;
      } else if (this.refreshRequested) {
        requestAnimationFrame(refresh);
      }
    }

    refresh();
  },



  /**
   *
   * @public
   * @method scrollEvents
   * @memberof scrolls
   * @description All scroll based calcs
   *
   */
  scrollEvents(e) {
    core.emitter.fire("app--scroll", e);

    // core.dom.html.addClass( "is-scrolling" );
    //
    // clearTimeout( this.scrollTimeout );
    //
    // this.scrollTimeout = setTimeout(() => {
    //     core.dom.html.removeClass( "is-scrolling" );
    // }, 300 );
    //
    // // Scroll Down
    // if ( e.deltaY < 0 ) {
    //     core.dom.html.removeClass( "is-scroll-up" ).addClass( "is-scroll-down" );
    //     core.emitter.fire( "app--scrolldown", e );
    //
    // // Scroll Up
    // } else {
    //     core.dom.html.removeClass( "is-scroll-down" ).addClass( "is-scroll-up" );
    //     core.emitter.fire( "app--scrollup", e );
    // }
  },



  /**
   *
   * @public
   * @method scrollTo
   * @memberof scrolls
   * @description Animate scroll to position
   *
   */
  scrollTo(scrollY) {
    window.scrollTo(scrollY, 0);
  },



  /**
   *
   * @public
   * @method transitionOut
   * @memberof scrolls
   * @description Transition Out Elements
   *
   */
  transitionOut() {
    let elementsInView = core.util.getElementsInView(this.allMaskElements);

    gsap.utils.toArray(elementsInView).forEach((element, index) => {
      gsap.delayedCall(index * 0.03, () => {
        element.classList.add('push');
      });
    });
  },



  /**
   *
   * @public
   * @method teardown
   * @memberof scrolls
   * @description Stop and Kill Scroll Instances
   *
   */
  teardown() {
    // Kill all active ScrollTrigger instances
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    if (this.scrolls) {
      this.scrolls.kill();
    }
  }

};

/******************************************************************************
 * Export
 *******************************************************************************/
export default scrolls;
