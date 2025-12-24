/**
 *
 * @public
 * @namespace util
 * @memberof core
 * @description Houses app-wide utility methods.
 *
 */
import $ from "properjs-hobo";
import ImageLoader from "properjs-imageloader";
import config from "./config";
import detect from "./detect";





/**
 *
 * @description Module onImageLoadHander method, handles event
 * @method isElementLoadable
 * @param {object} el The DOMElement to check the offset of
 * @memberof core.util
 * @returns {boolean}
 *
 */
const isElementLoadable = function ( el ) {
    let ret = false;

    if ( el ) {
        const bounds = el.getBoundingClientRect();

        ret = ( bounds.top < (window.innerHeight * 2) );
    }

    return ret;
};




/**
 *
 * @description Module isElementVisible method, handles element boundaries
 * @method isElementVisible
 * @param {object} el The DOMElement to check the offsets of
 * @memberof core.util
 * @returns {boolean}
 *
 */
const isElementVisible = function ( el ) {
    let ret = false;

    if ( el ) {
        const bounds = el.getBoundingClientRect();

        ret = ( bounds.top < ( window.innerHeight / 4) && bounds.bottom > 0 );
    }

    return ret;
};




/**
 *
 * @description Fresh query to lazyload images on page
 * @method loadImages
 * @param {object} images Optional collection of images to load
 * @param {function} handler Optional handler for load conditions
 * @memberof core.util
 * @returns {ImageLoader}
 *
 */

const loadImages = function(images, handler) {
	const rQuery = /\?(.*)$/;
	const map = function(vnt) {
		return parseInt(vnt, 10);
	};

	let $img = null;
	let data = null;
	let imgWidths = null;
	let width = null;
    let breakpoints = null;
	let currentBreakpoint = null;
	let source = null;
	let i = null;
	let filename = null;
	let extention = null;

	// Normalize the handler
	handler = handler || isElementLoadable;

	// Normalize the images
	images = images || $(config.lazyImageSelector);

	// Hook here to determine image variant sizes to load ?

	i = images.length;

	for (i; i--; ) {
		$img = images.eq(i);
		data = $img.data();

    $img.addClass("loaded");


    if (data.breakpoints) {

                width = window.innerWidth;

        // Gather breakpoints and image sizes -> Then match

        breakpoints = data.breakpoints.split(',').map(map);
                currentBreakpoint = getClosestValue(breakpoints, width);

        if (data.orientation){

            let orientationSource = $img.data(`src${currentBreakpoint}`).replace(rQuery, '');

            $img[0].setAttribute(config.lazyImageAttr, `${orientationSource}`);

        }else{

            source = data.imgSrc.replace(rQuery, '');

            filename = source.replace( /(\_)(?!.*\1).*[0-9]+x/ , "_" + currentBreakpoint + "x" );

            $img[0].setAttribute(config.lazyImageAttr, `${filename}`);

        }


    }

	}

	return new ImageLoader({
		elements: images,
		property: config.lazyImageAttr,
		executor: handler
	});
};



/**
 *
 * @description Update image sizes on Resize (for images that have already been loaded)
 * @method updateImages
 * @param {Hobo} images The optional argument passed collection to reload
 * @memberof util
 *
 */
const updateImages = function(images) {

	images = images || $(`[${config.imageLoaderAttr}]`);

	if (images.length) {
		images.attr(config.imageLoaderAttr, '');

		loadImages(images, noop);
	}
};





/**
 *
 * @description All true all the time
 * @method noop
 * @memberof core.util
 * @returns {boolean}
 *
 */
const noop = function () {
    return true;
};


/**
 * @description Retrieves elements within a loadable position on the page.
 * @method getElementsInView
 * @memberof core.util
 * @param {Hobo} $nodes The collection to process.
 * @param {function} executor Optional method to determine `in view`.
 * @returns {Hobo} - A collection of elements in view.
 */
const getElementsInView = function ($nodes, executor) {
    let i = $nodes.length;
    const ret = [];

    executor = executor || isElementVisible;

    for (i; i--;) {
        if (executor($nodes[i])) {
            ret.push($nodes[i]);
        }
    }

    return $(ret);
};


/**
 *
 * @description Get the applied transition duration from CSS
 * @method getTransitionDuration
 * @param {object} el The DOMElement
 * @memberof util
 * @returns {number}
 *
 */
const getTransitionDuration = function ( el ) {
    let ret = 0;
    let duration = null;
    let isSeconds = false;
    let multiplyBy = 1000;

    if ( el ) {
        duration = getComputedStyle( el )[ detect.getPrefixed( "transition-duration" ) ];
        isSeconds = duration.indexOf( "ms" ) === -1;
        multiplyBy = isSeconds ? 1000 : 1;

        ret = parseFloat( duration ) * multiplyBy;
    }

    return ret;
};




/**
 *
 * @description get orientation of the device
 * @method getOrientation
 * @param {Hobo} images The optional argument passed collection to reload
 * @memberof util
 *
 */
const getOrientation = function() {

    return window.innerWidth > window.innerHeight ? "landscape" : "portrait";

};






/**
 *
 * @description Select siblings of element
 * @method getSiblings
 * @memberof core.util
 * @returns {boolean}
 *
 */
const getSiblings = function (e) {

    let siblings = []; 

    // if no parent, return no sibling
    if(!e.parentNode) {
        return siblings;
    }

    // first child of the array
    let sibling  = e.firstChild;
    
    // collecting siblings
    while (sibling) {
        if (sibling.nodeType === 1 && sibling !== e) {
            siblings.push(sibling);
        }
        sibling = sibling.nextSibling;
    }
    return siblings;
};



/**
 *
 * @method normalizePath
 * @memberof util
 * @description Normalizes a path by removing trailing slashes.
 * @returns {string}
 *
 */
const normalizePath = function(path) {
    return path === "/" ? path : path.replace(/\/+$/, "");
};



/**
 *
 * @method getClosestValue
 * @memberof util
 * @param {array} arr The array to process
 * @param {number} closestTo The number to get close to
 * @description Get closest number value without going under
 * @returns {number}
 *
 */
const getClosestValue = function (arr, closestTo) {
    // Get the highest number in arr in case it matches nothing.
    let close = Math.max.apply(null, arr);
    let i = arr.length;

    for (i; i--; ) {
        // Check if it's higher than your number, but lower than your closest value
        if (arr[ i ] >= closestTo && arr[ i ] < close) {
            close = arr[ i ];
        }
    }

    return close;
};



/**
 *
 * @description Add pixel units when inline styling
 * @method px
 * @param {string} str The value to pixel-ify
 * @memberof util
 * @returns {string}
 *
 */
const px = function ( str ) {
    return `${str}px`;
};




/******************************************************************************
 * Export
*******************************************************************************/
export {
    noop,
    loadImages,
    updateImages,
    isElementLoadable,
    isElementVisible,
    getElementsInView,
    getTransitionDuration,
    getSiblings,
    getOrientation,
    normalizePath,
    getClosestValue,
    px
};
