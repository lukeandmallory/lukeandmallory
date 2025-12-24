# Luke & Mallory

> Written by Jordan Sowers

> Static Site Template

### Getting Started

* Download this template and install the packages with `npm install`. 
* Run build for ProperJS Framework `npm run build:hobo`. 
* Download Gems with `bundle install`. 


### Dev 

To run the project use `git pull` to grab the latest edits from Decap CMS. Then `bundle exec jekyll buld to compile`. 

Use `npm start` and `bundle exec jekyll serve` to then run the latest instance of the project. The static directory is where browser-sync will serve files from. This is where webpack and Jekyll will compile your CSS, JS and html files to. You should add images, fonts etc to this directory.

The project is configured for [Webpack version 5](https://webpack.js.org/guides/migrating) so familiarization there is good.



### Netlify

This site uses Netlify for continous development and hosting.

To install Netlify Command Line Tools use `npm install netlify-cli -g`.
https://www.netlify.com/docs/cli/

* `netlify unlink` - Resets connection to Netlify
* `netlify init` - Establishes new site on Netlify
* Build Command: none
* Publish Directory: static

### Deployments

* `npm run build:netlify` - Deploys site to staging
* `netlify deploy --prod` - Pushes the build to production on Netlify  


Here are some useful links for working on AWS Linux boxes.
* [NGINX setup on EC2](https://gist.github.com/dragonjet/270cf0139df45d1b7690)
* [Node.js setup on EC2](https://codeforgeek.com/2015/05/setup-node-development-environment-amazon-ec2)
* [Node.js port forwarding](https://gist.github.com/kentbrew/776580)


### Resources

* [Icongen](http://iconogen.com)
* [SVG Optimizer](https://petercollingridge.appspot.com/svg-editor)
