import router from "./router";
import * as core from "./core";
import intro from "./intro";
import nav from "./class/Nav";
import gallery from "./class/Gallery";
import Analytics from "./class/Analytics";

/**
 *
 * @public
 * @class App
 * @classdesc Load the App application Class to handle it ALL.
 *
 */
class App {
    constructor () {
        this.core = core;
        this.intro = intro;
        this.nav = nav;
        this.gallery = gallery;
        this.router = router;
        this.initModules();
    }

    /**
     *
     * @public
     * @instance
     * @method initModules
     * @memberof App
     * @description Initialize application modules.
     *
     */
    initModules () {

        // Detect
        this.core.detect.init();

        // Navigation
        this.nav.init();

        // Gallery
        this.gallery.init();

        // Views
        this.intro.init();

        // Scrolls
        this.core.scrolls.init();

        // Resizes
        this.core.resizes.init();

        // Controller
        this.router.init();

        //Analytics
        this.analytics = new Analytics();
    }
}


/******************************************************************************
 * Expose
*******************************************************************************/
window.onload = function() {

  window.app = new App();

};

/******************************************************************************
 * Export
*******************************************************************************/
export default window.app;
