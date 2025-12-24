import $ from "properjs-hobo";
import PageController from "properjs-pagecontroller";
import ImageController from "./class/ImageController";
import AnimateController from "./class/AnimateController";
import * as core from "./core";


/**
 *
 * @public
 * @namespace router
 * @description Handles async web app routing for nice transitions.
 *
 */
const router = {
    /**
     *
     * @public
     * @method init
     * @memberof router
     * @description Initialize the router module.
     *
     */
    init () {
        this.pageClass = "";
        this.pageDuration = core.config.defaultDuration;
        this.bindEmpty();
        this.initPages();
    },



    
    /**
     *
     * @public
     * @method route
     * @param {string} path The uri to route to
     * @memberof router
     * @description Trigger app to route a specific page. [Reference]{@link https://github.com/ProperJS/Router/blob/master/Router.js#L222}
     *
     */
    route ( path ) {
        this.controller.getRouter().trigger( path );
    },




    /**
     *
     * @public
     * @method push
     * @param {string} path The uri to route to
     * @param {function} cb Optional callback to fire
     * @memberof router
     * @description Trigger a silent route with a supplied callback.
     *
     */
    push ( path, cb ) {
        this.controller.routeSilently( path, (cb || core.util.noop) );
    },




    /**
     *
     * @public
     * @method initPages
     * @memberof router
     * @description Create the PageController instance.
     *
     */
    initPages () {
        
        this.controller = new PageController({
          transitionTime: this.pageDuration, // Default
           routerOptions: { // Default
               historyOptions: {},
           },
           routes: [
             "/",
             ":view",
             ":view/:uid"
           ], // Default
        });
        

        //this.controller.on( "page-controller-router-samepage", () => {} );
        this.controller.on( "transition-out", this.changePageOut.bind( this ) );
        this.controller.on( "document", this.changeContent.bind( this ) );
        this.controller.on( "transition-in", this.changePageIn.bind( this ) );
        this.controller.on( "initialized", this.initPage.bind( this ) );

        this.controller.bind();
    },




    /**
     *
     * @public
     * @method initPage
     * @param {object} data The PageController data object
     * @memberof router
     * @description Cache the initial page load.
     *
     */
    initPage ( data ) {
        this.changeClass( data );
        this.execControllers();
    },




    /**
     *
     * @public
     * @method parseDoc
     * @param {string} html The responseText to parse out
     * @memberof router
     * @description Get the DOM information to cache for a request.
     * @returns {object}
     *
     */
    parseDoc ( html ) {
        let doc = document.createElement( "html" );
        let main = null;

        doc.innerHTML = html;

        doc = $( doc );
        main = doc.find( core.config.mainSelector );

        document.title = doc.find('title')[0].innerText;

        return {
            doc: doc,
            main: main,
            html: main[ 0 ].innerHTML
        };
    },




    /**
     *
     * @public
     * @method bindEmpty
     * @memberof router
     * @description Suppress #hash links.
     *
     */
    bindEmpty () {
        core.dom.body.on( "click", "[href^='#']", ( e ) => e.preventDefault() );
    },



    /**
     *
     * @public
     * @method changeClass
     * @param {object} data The PageController data object
     * @memberof router
     * @description Handle document className swapping by page section.
     *
     */
    changeClass ( data ) {

        if ( this.view ) {
            document.documentElement.classList.remove( `is-${this.view}-page` );
        }

        this.view = (data.request.params.uid || data.request.params.view|| "home");

        document.documentElement.classList.add( `is-${this.view}-page` );
    },




    /**
     *
     * @public
     * @method changePageOut
     * @param {object} data The PageController data object
     * @memberof router
     * @description Trigger transition-out animation.
     *
     */
    changePageOut ( data ) {

        core.emitter.fire("app--transition-out");

        document.body.classList.add( "is-routing", "is-inactive" );
        document.body.classList.remove("transitions-enabled");

        document.b

        this.destroyControllers();
    },




    /**
     *
     * @public
     * @method changeContent
     * @param {object} data The PageController data object
     * @memberof router
     * @description Swap the new content into the DOM.
     *
     */
    changeContent ( data ) {

        const doc = this.parseDoc( data.response );

        core.dom.main[ 0 ].innerHTML = doc.html;

        window.scrollTo( 0, 0 );

        core.emitter.fire("app--scroll-teardown");

        core.emitter.fire( "app--analytics-push" );

        this.changeClass( data );
    },


    /**
     *
     * @public
     * @method changePageIn
     * @param {object} data The PageController data object
     * @memberof router
     * @description Trigger transition-in animation.
     *
     */
    changePageIn ( /* data */ ) {

        document.body.classList.remove( "is-routing", "is-inactive" );
        this.execControllers();

    },



    /**
     *
     * @public
     * @method execControllers
     * @memberof router
     * @description Run page controllers.
     * @notes Intro.js looks when app intilaizes, and when to emit app--exec-animations
     * @notes AnimateController.js watches for transition in to exec transitionIn()
     *
     */
    execControllers () {
        this.images = core.dom.main.find( core.config.lazyImageSelector );
        this.highResImages = core.dom.main.find( core.config.lazyHiResImageSelector );

        this.imageController = new ImageController( this.images );
        this.imageController.on( "preloaded", () => {


            // Set aspect ratio class to iamges 
          this.images.forEach(image => {
            if (image.naturalHeight > image.naturalWidth) {
                image.classList.add("portrait");
              } else {
                image.classList.add("landscape");
            }
          });

          this.anims = core.dom.main.find( core.config.animSelector );
          this.animController = new AnimateController( this.anims );

          core.emitter.fire( "app--intro-teardown" );
          core.emitter.fire( "app--init-image-events" );
          core.emitter.fire( "app--resize-debounced" );

        });


        this.imageController.on("lazyloaded", () => {

            // Set aspect ratio class to iamges 
            this.images.forEach(image => {
                if (image.naturalHeight > image.naturalWidth) {
                    image.classList.add("portrait");
                } else {
                    image.classList.add("landscape");
                }
            });
            
            core.emitter.fire( "app--init-image-events" );
            core.emitter.fire( "app--resize-debounced" );
        });





        // Preload high-res images

        let screenWidth = window.innerWidth;
        let dataAttribute;
    
        if (screenWidth >= 2000) {
            dataAttribute = "data-focus-2000";
        } else if (screenWidth >= 1600) {
            dataAttribute = "data-focus-1600";
        } else if (screenWidth >= 1200) {
            dataAttribute = "data-focus-1200";
        }

        if (screenWidth >= 1200) {
                

            // Create an array to store the new images
            let highResImages = [];
            
            this.highResImages.forEach((img) => {
                let $img = $(img); // Wrap in jQuery
                
                let highResSrc = $img.attr(dataAttribute); // Get the correct image source
        
                if (highResSrc) {
                    // Create a new hidden image element
                    let highResImg = new Image();
                    highResImg.src = highResSrc;
        
                    // Store it in an array
                    highResImages.push(highResImg);
        
                }
            });
        }
        

        core.emitter.fire( "app--init");
        core.emitter.fire( "app--init-scroll" );
        core.emitter.fire( "app--init-media" );

    },
    

    /**
     *
     * @public
     * @method destroyControllers
     * @memberof router
     * @description Kill page controllers.
     *
     */
    destroyControllers () {
        if ( this.imageController ) {
            this.imageController.destroy();
            this.imageController = null;
        }

        if ( this.animController ) {
            this.animController.destroy();
            this.animController = null;
        }

    }
};



/******************************************************************************
 * Export
*******************************************************************************/
export default router;
