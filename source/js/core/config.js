import Easing from "properjs-easing";


/**
 *
 * @public
 * @namespace config
 * @memberof core
 * @description Stores app-wide config values.
 *
 */
const config = {
    /**
     *
     * @public
     * @member defaultEasing
     * @memberof core.config
     * @description The default easing function for javascript Tweens.
     *
     */
    defaultEasing: Easing.easeInOutCubic,




    /**
     *
     * @public
     * @member customEase
     * @memberof core.config
     * @description The default Custom easing function for javascript Tweens.
     *
     */
    CustomEase: ".73,0,.21,1",
    // CustomEase: "0.6, 0.192, 0.098, 1.03",




    /**
     *
     * @public
     * @member defaultDuration
     * @memberof core.config
     * @description The default duration for javascript Tweens.
     *
     */
    defaultDuration: 200,


    /**
     *
     * @public
     * @member mainSelector
     * @memberof core.config
     * @description The string selector used for <main> node.
     *
     */
    mainSelector: ".js-main",


    /**
     *
     * @public
     * @member introSelector
     * @memberof core.config
     * @description The string selector used for <intro> node.
     *
     */
    introSelector: ".js-intro",


    /**
     *
     * @public
     * @member viewSelector
     * @memberof core.config
     * @description The string selector used for <view> nodes.
     *
     */
    viewSelector: ".js-view",


    /**
     *
     * @public
     * @member naviSelector
     * @memberof core.config
     * @description The string selector used for <navi> node.
     *
     */
    naviSelector: ".js-navi",


    /**
     *
     * @public
     * @member lazyImageSelector
     * @memberof core.config
     * @description The string selector used for images deemed lazy-loadable.
     *
     */
    lazyImageSelector: ".js-lazy-image",


       /**
     *
     * @public
     * @member lazyHiResImageSelector
     * @memberof core.config
     * @description The string selector used for images deemed lazy-loadable high res images. 
     *
     */
    lazyHiResImageSelector: ".js-lazy-hi-res-image",

    
    /**
     *
     * @public
     * @member animSelector
     * @memberof core.config
     * @description The string selector used for animatables.
     *
     */
    animSelector: ".js-animate",


    /**
     *
     * @public
     * @member lazyImageAttr
     * @memberof core.config
     * @description The string attribute for lazy image source URLs.
     *
     */
    lazyImageAttr: "data-img-src",


    /**
     *
     * @public
     * @member imageLoaderAttr
     * @memberof core.config
     * @description The string attribute ImageLoader gives loaded images.
     *
     */
    imageLoaderAttr: "data-imageloader",



    /**
     *
     * @public
     * @member navigation
     * @memberof core.config
     * @description The string selector used for navigation elements
     *
     */
    navigation: ".js-navigation",


};



/******************************************************************************
 * Export
*******************************************************************************/
export default config;
