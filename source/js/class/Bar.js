import * as core from "../core";
import gsap from "gsap";
import $ from "properjs-hobo";

let _instance = null;
const $_jsBar = $('<div class="load-bar"><div class="bar-inner"></div></div>');
const $_jsInner = $_jsBar.find(".bar-inner");
const barCounter = { width: 0 };

/**
 *
 * @private
 * @class Bar
 * @classdesc Shimmed load bars set a high initial animation duration
 *            that can be stopped and completed upon request.
 * @memberof loading
 *
 */
class Bar {
    constructor() {
        this.tween = null;
        this.timeout = 5; // seconds
    }

    /**
     *
     * @instance
     * @method append
     * @memberof loading.Bar
     * @description Append the element to the DOM.
     *
     */
    append() {
        core.dom.body.append($_jsBar);
    }

    /**
     *
     * @instance
     * @method load
     * @memberof loading.Bar
     * @description Initialize the load bar UI for progress shim.
     *
     */
    load() {
        this.append();

        this.tween = gsap.to(barCounter, {
            duration: this.timeout,
            width: window.innerWidth,
            onUpdate: this.update.bind(this)
        });
    }

    /**
     *
     * @instance
     * @method stop
     * @param {function} callback The function to call when Tween is complete
     * @memberof loading.Bar
     * @description Terminate the load bar animation.
     *
     */
    stop(callback) {
        this.tween.kill();

        const fromWidth = this.getFrom();

        this.tween = gsap.fromTo(
            barCounter,
            {
                width: fromWidth
            },
            {
                duration: 0.5,
                width: window.innerWidth,
                onUpdate: this.update.bind(this),
                onComplete: this.complete.bind(this, callback),
                ease: "circ.inOut"
            }
        );
    }

    /**
     *
     * @instance
     * @method update
     * @memberof loading.Bar
     * @description Animate/Tween the load bar UI.
     *
     */
    update() {
        $_jsInner[0].style.width = core.util.px(barCounter.width);
    }

    /**
     *
     * @instance
     * @method complete
     * @param {function} callback The function to call when transition is complete
     * @memberof loading.Bar
     * @description Complete the load bar UI sequence and detach the node.
     *
     */
    complete(callback) {
        $_jsBar.addClass("is-done");

        setTimeout(() => {
            $_jsBar
                .detach()
                .removeClass("is-done");
            $_jsInner.attr("style", "");

            barCounter.width = 0;

            callback();
        }, core.util.getTransitionDuration($_jsBar[0]));
    }

    /**
     *
     * @instance
     * @method getFrom
     * @memberof loading.Bar
     * @description Get the current value to tween from.
     * @returns {number}
     *
     */
    getFrom() {
        return $_jsInner[0].clientWidth;
    }
}

/**
 *
 * @public
 * @namespace bar
 * @description Performs a loader bar interaction.
 * @memberof loading
 *
 */
const bar = {
    /**
     *
     * @public
     * @method load
     * @param {string} position The placement position for the load bar.
     * @param {string} color The optional color tone for the load bar.
     * @memberof loading.bar
     * @description Shims a "loading" progress bar based on... nothing!
     *
     */
    load(position, color) {
        _instance = new Bar(position, color);
        _instance.load();
    },

    /**
     *
     * @public
     * @method stop
     * @memberof loading.bar
     * @description Stops load bar animation and removes the bar instance.
     *
     */
    stop() {
        if (_instance) {
            _instance.stop(() => {
                _instance = null;
            });
        }
    }
};

/******************************************************************************
 * Export
*******************************************************************************/
export default bar;
