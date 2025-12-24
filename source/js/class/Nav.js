import config from "../core/config";
import * as core from "../core";
import * as util from "../core/util";
import gsap from "gsap";



/**
 * @public
 * @namespace nav
 * @description Site-wide navigation module handling active states and events.
 * @memberof menus
 */
const nav = {
    
    /**
     * @public
     * @method init
     * @memberof menus.init
     * @description Initializes navigation event listeners.
     */
    init() {
        core.emitter.on("app--transition-out", this.teardown.bind(this));
        core.emitter.on("app--resize", this.resize.bind(this));
        core.emitter.on("app--init", this.bind.bind(this));
    },




    /**
     * @public
     * @method bind
     * @memberof menus.bind
     * @description Binds navigation links and sets active/inactive states based on URL.
     */
    bind() {
        const navLinks = document.querySelectorAll(".js-navigation a"); // Select all nav links
        const currentPath = window.location.pathname; // Get the current page path

        const normalizedCurrentPath = core.util.normalizePath(currentPath);

        navLinks.forEach(link => {
        

        const href = core.util.normalizePath(link.getAttribute("href"));

        if (href === normalizedCurrentPath) {
            link.classList.add("active");
            link.classList.remove("inactive");

            navLinks.forEach(otherLink => {
                if (otherLink !== link) {
                    otherLink.classList.add("inactive");
                }
            });
        } else if (normalizedCurrentPath === "/") {
            link.classList.remove("inactive");
            link.classList.add("active");
        } else {
            link.classList.add("active");
        }
        });
    },




    /**
     * @public
     * @method resize
     * @memberof menus.resize
     * @description Placeholder function for handling resize events.
     */
    resize() {
        // Future logic for handling navigation changes on resize
    },




    /**
     * @public
     * @method teardown
     * @memberof menus.teardown
     * @description Cleanup function for removing event listeners when needed.
     */
    teardown() {
        // Future logic for tearing down event listeners or resetting states
    }
};




/****************************************************************************
 * Export
 ****************************************************************************/
export default nav;
