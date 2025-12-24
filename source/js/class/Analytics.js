import log from "../core/log";
import env from "../core/env";
import loadJS from "fg-loadjs";
import emitter from "../core/emitter";

// Singleton
let _instance = null;

/**
 *
 * @public
 * @class Analytics
 * @classdesc Handles Google Analytics 4 via gtag.js.
 * @memberof core
 *
 */
class Analytics {
    constructor () {
        if (!_instance) {
            this.stageGA4ID = ""; // optional: a separate ID for staging
            this.prodGA4ID = "G-PWBFNG3BMM"; // should be a G-XXXXXX ID
            this.gtagScript = "https://www.googletagmanager.com/gtag/js?id=" + this.getTrackingID();

            this.initGoogleAnalytics();

            emitter.on("app--analytics-pageview", this.track.bind(this));

            _instance = this;
        }

        return _instance;
    }

    getTrackingID() {
        return env.isProd() ? this.prodGA4ID : this.stageGA4ID;
    }

    /**
     *
     * @public
     * @method initGoogleAnalytics
     * @memberof core.Analytics
     * @description Loads gtag.js and sets up tracking.
     *
     */
    initGoogleAnalytics () {
        // Load GA4 gtag.js script
        loadJS(this.gtagScript, () => {

            window.dataLayer = window.dataLayer || [];
            function gtag(){ window.dataLayer.push(arguments); }
            window.gtag = gtag;

            gtag("js", new Date());
            gtag("config", this.getTrackingID(), {
                page_path: window.location.pathname
            });
        });
    }

    /**
     *
     * @public
     * @method track
     * @memberof core.Analytics
     * @description Track page views via GA4 (for SPA/AJAX routing).
     *
     */
    track () {
        log("Analytics pageview", window.location.href);

        if (window.gtag) {
            window.gtag("event", "page_view", {
                page_path: window.location.pathname,
                page_location: window.location.href,
                page_title: document.title
            });
        }
    }
}

export default Analytics;
