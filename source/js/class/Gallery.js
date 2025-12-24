import * as core from "../core";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import { set } from "immutable";

/**
 *
 * @public
 * @namespace gallery
 * @description Executes gallery Focus functionality with animation.
 * @memberof menus
 *
 */
const gallery = {

  

  /**
   *
   * @public
   * @method init
   * @memberof gallery
   * @description Initializes the gallery and attaches event listeners.
   *
   */
  init() {
    core.emitter.on("app--transition-in", this.setupFocus.bind(this));

    gsap.registerPlugin(CustomEase);
  },


         



  /**
   *
   * @public
   * @method setupFocus
   * @memberof gallery
   * @description Sets up the Focus functionality.
   *
   */
  setupFocus() {
    this.images = Array.from(document.querySelectorAll(".js-img-zoom img"));
    if (this.images.length === 0) return;

    this.currentIndex = 0;

    this.customEase = CustomEase.create("customEase", core.config.CustomEase);

    

    // Create the Focus element
    this.Focus = document.createElement("div");
    this.Focus.classList.add("focus-overlay");
    this.Focus.innerHTML = `
      <div class="focus-content grid-col flexbox flex-align-center">
        <span class="img-container -full flexbox flex-align-center "><img class="focus-img" src="" alt="Expanded Image"></span>
        <div class="img-meta flexbox space-between -full grid-col">
          <div class="meta-fields -full">
            <div class="-o-hidden grid-col-1">
              <div class="fig-index js-mask -masked">
              </div>
            </div> 
            <div class="-o-hidden grid-col-1">
              <div class="fig-year js-mask -masked">
              </div>
            </div> 
            <div class="-o-hidden grid-col-1">
              <div class="fig-detail js-mask -masked">
              </div>
            </div> 
            <div class="-o-hidden grid-col-1">
              <div class="fig-location js-mask  -masked">
              </div>
            </div> 
          </div>
        </div>
        <div class="-o-hidden close">
          <div class="js-close js-mask -masked">Close</div>
          </div> 
      </div>
      <div class="nav-area nav-prev"></div>
      <div class="nav-area nav-next"></div>
    `;
    document.body.appendChild(this.Focus);

    this.Logo = document.body.querySelectorAll(".js-logo");
    this.LogoMasks = document.body.querySelectorAll(".js-logo-mask");
    this.FocusImg = this.Focus.querySelector(".focus-img");
    this.ImgContainer = this.Focus.querySelector(".img-container");
    this.MaskedElements = this.Focus.querySelectorAll(".js-mask");
    this.indexDisplay = this.Focus.querySelector(".fig-index"); // Index element
    this.locationDisplay = this.Focus.querySelector(".fig-location"); // Index element
    this.detailDisplay = this.Focus.querySelector(".fig-detail"); // Index element
    this.yearDisplay = this.Focus.querySelector(".fig-year"); // Index element
    this.closeButton = this.Focus.querySelector(".js-close");
    this.Gallery = document.body.querySelector(".js-gallery");
    this.hasOpenedFocus = false;

    // Attach event listeners
    this.bindEvents();
  },

  

  /**
   *
   * @public
   * @method bindEvents
   * @memberof gallery
   * @description Binds event listeners for the Focus.
   *
   */
  bindEvents() {
    // Open Focus on image click
    this.images.forEach((img, index) => {
        img.addEventListener("click", () => this.openFocus(index, img));
        img.addEventListener("dragstart", (event) => event.preventDefault());
    });

    // Close Focus
    this.closeButton.addEventListener("click", () => this.closeFocus());

    // Navigation areas
    this.navPrev = this.Focus.querySelector(".nav-prev");
    this.navNext = this.Focus.querySelector(".nav-next");

    this.navPrev.addEventListener("click", () => this.navigateFocus("prev"));
    this.navNext.addEventListener("click", () => this.navigateFocus("next"));

    // Change cursor styles on hover
    this.navPrev.addEventListener("mouseenter", () => document.body.style.cursor = "w-resize");
    this.navNext.addEventListener("mouseenter", () => document.body.style.cursor = "e-resize");
    this.navPrev.addEventListener("mouseleave", () => document.body.style.cursor = "");
    this.navNext.addEventListener("mouseleave", () => document.body.style.cursor = "");

    // Keyboard navigation
    document.addEventListener("keydown", (e) => this.handleKeydown(e));

  },

  

  /**
   *
   * @public
   * @method openFocus
   * @memberof gallery
   * @description Opens the Focus with the selected image and applies its data-align class.
   *
   */
  openFocus(index, clickedImg) {
    this.currentIndex = (index + this.images.length) % this.images.length;

    document.body.classList.add("scrollstop");

    // Get data attributes
    const location = clickedImg.getAttribute("data-location");
    const detail = clickedImg.getAttribute("data-detail");
    const year = clickedImg.getAttribute("data-year");

    // Remove existing align classes
    this.Focus.classList.remove("align-left", "align-right", "align-center", "align-top-right");
    this.FocusImg.classList.add("-transparent");
    this.FocusImg.addEventListener("dragstart", (event) => event.preventDefault());

    this.updateFocusImage();
    this.Focus.classList.add("visible");


    // Update Image Metadata
    this.indexDisplay.textContent = String(this.currentIndex + 1).padStart(2, "0");
    this.locationDisplay.textContent = String(location);
    this.detailDisplay.textContent = String(detail);
    this.yearDisplay.textContent =String(year);

    // Fade in animation
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.classList.add("focus-active");
        console.log( this.FocusImg);
        gsap.set(this.Gallery, { y: 40 });

      }
    });

    tl
      // .to(this.LogoMasks, { yPercent: -220, duration: 0.8, ease: this.customEase, stagger: 0.1})
      // .to(this.Focus, { opacity: 1, duration: 0.4, ease: "none" }, "-=0.4")
      .to(this.Logo, { opacity: 0, duration: 0.4, ease: "none" })
      .to(this.Focus, { opacity: 1, duration: 0.4, ease: "none" }, "-=0.4")
      .to(this.FocusImg, { opacity: 1, duration: 0.4, ease: "none",  overwrite: true }, "+=0.1")
      .to(this.FocusImg, { y: 0, duration: 1, ease: this.customEase }, "-=.8")
      .to(this.MaskedElements ,{duration:1, ease: this.customEase, y: 0, stagger:.03}, "-=.8")
      .to(this.Gallery, { y: -20, duration: 1, ease: this.customEase }, "-=1.6")
      //.to(this.FocusMeta, { opacity: 1, duration: 0.4, ease: "none" }, "-=0.1"); // Slight delay for smoother transition
  },

  

  /**
   *
   * @public
   * @method closeFocus
   * @memberof gallery
   * @description Closes the Focus after fade-out animation.
   *
   */
  closeFocus() {
    const tl = gsap.timeline({
      onStart: () => {
        document.body.classList.remove("scrollstop", "focus-active");
        //this.Focus.classList.add("-no-p-events"); // Temporarily disable pointer events while closing
      },
      onComplete: () => {

        this.FocusImg.src = ""; // Clears the image after full fade-out
        this.FocusImg.style = "";
        this.Focus.classList.remove("visible"); // Only hides the Focus after animation completes
        this.Focus.classList.remove("-no-p-events"); // Add pointer events back after closing

        // Clear props
        gsap.set(this.MaskedElements, { clearProps: "all" });
     
        gsap.killTweensOf(this.FocusImg);
        gsap.set(this.FocusImg, { clearProps: "all" });

        gsap.killTweensOf(this.Focus);
        gsap.set(this.Focus, { clearProps: "all" });

        this.Focus.classList.remove("portrait", "landscape");
        this.FocusImg.classList.remove("-transparent");


        // Mark focus as closed, and reset for animation to ignore entry since the gallery parent is animating its entry
        this.hasOpenedFocus = false; 

      },
    });

    tl.to(this.MaskedElements ,{duration: .4, ease: this.customEase, yPercent: -110})
      .to(this.FocusImg, { y: -20, duration: .6, ease: this.customEase }, "-=.4")
      .to(this.FocusImg, { opacity: 0, duration: 0.4 }, "-=0.6")
      .to(this.Focus, { opacity: 0, duration: .8 }, "-=.1")
      .to(this.Logo, { opacity: 1, duration: 0.4, ease: "none" }, "-=.8")
      .to(this.Gallery, { y: 0, duration: 1, ease: this.customEase }, "-=1.2");
  },

  

  /**
   *
   * @public
   * @method updateFocusImage
   * @memberof gallery
   * @description Handles smooth transition between images without flicker.
   *
   */
  updateFocusImage() {

    let currentImage = this.images[this.currentIndex];

    // Determine the appropriate image source based on screen width
    let newImageSrc;
    const screenWidth = window.innerWidth;

    if (screenWidth >= 2000) {
      newImageSrc = currentImage.getAttribute("data-focus-2000");
    } else if (screenWidth >= 1600) {
      newImageSrc = currentImage.getAttribute("data-focus-1600");
    } else if (screenWidth >= 1200) {
      newImageSrc = currentImage.getAttribute("data-focus-1200");
    } else {
      newImageSrc = currentImage.getAttribute("src"); // Default image for smaller screens
    }

    // **Check if this is the first time opening**
    if (!this.hasOpenedFocus) {

 
        this.FocusImg.style.opacity = 0;
        // Directly set image source
        this.FocusImg.src = newImageSrc;

        // Mark focus as opened
        this.hasOpenedFocus = true; 
      
    } else {

        // **Fade out existing image before changing source**
        gsap.to(this.ImgContainer, {
            opacity: 0,
            duration: 0.2,
            ease: "linear",
            onComplete: () => {

                // Change the image source
                this.FocusImg.src = newImageSrc;

                // Ensure the image is loaded before making it visible
                this.FocusImg.onload = () => {

                    // Fade in new image 
                    gsap.to(this.ImgContainer, {
                        opacity: 1,
                        duration: 0.4,
                        ease: "linear"
                    });
                };
            }
        });
    }


    // Extract metadata
    const location = currentImage.getAttribute("data-location");
    const detail = currentImage.getAttribute("data-detail");
    const year = currentImage.getAttribute("data-year");

    setTimeout(() => {
        // Update Image Metadata
        this.indexDisplay.textContent = String(this.currentIndex + 1).padStart(2, "0");
        this.locationDisplay.textContent = location;
        this.detailDisplay.textContent = detail;
        this.yearDisplay.textContent = year;
    }, 20); // Small delay prevents class flickering
  },
  

  /**
   *
   * @public
   * @method navigateFocus
   * @memberof gallery
   * @description Handles left/right click navigation in the Focus.
   *
   */
  navigateFocus(direction) {
    if (direction === "prev") {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    } else if (direction === "next") {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }
    this.updateFocusImage();
  },

  

  /**
   *
   * @public
   * @method handleKeydown
   * @memberof gallery
   * @description Handles keyboard navigation for the Focus.
   *
   */
  handleKeydown(event) {
    if (event.key === "Escape") {
      this.closeFocus();
    } else if (event.key === "ArrowRight") {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.updateFocusImage();
    } else if (event.key === "ArrowLeft") {
      this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
      this.updateFocusImage();
    }
  },

  

  /**
   *
   * @public
   * @method teardown
   * @memberof gallery
   * @description Cleans up event listeners and removes the Focus from the DOM.
   *
   */
  teardown() {
    if (!this.Focus) return;

    // Remove event listeners
    this.images.forEach((img) => img.removeEventListener("click", this.openFocus));
    this.closeButton.removeEventListener("click", this.closeFocus);
    this.Focus.removeEventListener("click", this.navigateFocus);
    document.removeEventListener("keydown", this.handleKeydown);

    // Remove Focus from DOM
    this.Focus.remove();
    this.Focus = null;
  },

};

/******************************************************************************
 * Export
 *******************************************************************************/
export default gallery;