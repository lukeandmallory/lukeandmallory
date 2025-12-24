import * as core from "./core";
import bar from "./class/Bar";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";

/**
 *
 * @public
 * @namespace intro
 * @description Performs the branded load-in screen sequence.
 * @memberof menus
 *
 */
const intro = {


    /**
     *
     * @public
     * @method init
     * @memberof menus.intro
     * @description Method initializes intro node in DOM.
     *
     */
    init () {
        this.customEase = CustomEase.create("customEase", core.config.CustomEase );
        core.emitter.on( "app--intro-teardown", this.teardown.bind( this ) );

        bar.load();
      
    },



    /**
     *
     * @public
     * @method teardown
     * @memberof menus.intro
     * @description Tear down & Kill Intro Instance
     *
     */
    teardown () {

        if ( core.dom.intro === null) {
          core.emitter.fire( "app--transition-in" );
          core.emitter.fire( "app--run-featured" );
          return
        }

        // Intro Animation

        bar.stop();
        setTimeout( () => {
          core.dom.body.addClass( "is-active" );
          
          core.dom.intro.remove();
          core.dom.intro = null;
        }, 2000 );

        setTimeout( () => {
          core.dom.intro.removeClass( "is-active" );
          document.body.classList.add("is-loaded");
          core.emitter.fire( "app--resize-debounced" );
          core.emitter.fire( "app--transition-in" );

          // this.LogoMasks = document.querySelectorAll(".js-logo-mask");
          // gsap.to(this.LogoMasks, { yPercent: -110, duration: 0.6, delay:0.1, ease: this.customEase, stagger: 0.05 });
        
        }, 1000);


   
      
    }
};


/******************************************************************************
 * Export
*******************************************************************************/
export default intro;