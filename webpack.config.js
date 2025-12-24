const path = require("path");
const ESLintWebpackPlugin = require("eslint-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const HtmlMinimizerPlugin = require("html-minimizer-webpack-plugin");

const webpackConfig = {
    mode: process.env.NODE_ENV === "production" ? "production" : "development",

    devtool: process.env.NODE_ENV === "production" ? false : "eval-source-map",

    plugins: [
        new ESLintWebpackPlugin(),
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "index.html"), // Input HTML template
            filename: path.resolve(__dirname, "static/index.html"), // Output to Jekyll's folder
        }),
    ],

    resolve: {
        modules: [
            path.resolve(__dirname),
            path.join(__dirname, "source"),
            "node_modules",
        ],
        mainFields: ["webpack", "browserify", "web", "hobo", "main"],
    },

    entry: {
        app: path.resolve(__dirname, "source/js/app.js"), // JavaScript entry point
    },

    output: {
        path: path.resolve(__dirname, "static"), // Output folder (Jekyll's output)
        filename: "js/app.js", // Output file for bundled JS
    },

    module: {
        rules: [
            {
                test: /\.js$/,
                include: [path.resolve(__dirname, "source/js")],
                use: [
                    {
                        loader: "babel-loader",
                        options: {
                            presets: ["@babel/preset-env"],
                        },
                    },
                ],
            },
            {
                test: /\.scss$/, // Match .scss files
                use: [
                    "style-loader", // Inject CSS into the DOM
                    "css-loader", // Resolve @import and url()
                    "sass-loader", // Compile Sass to CSS
                ],
            },
        ],
    },

    optimization: {
        minimize: process.env.NODE_ENV === "production",
        minimizer: [
            `...`, // Retain default JS/CSS minimizers
            new HtmlMinimizerPlugin(), // Minimize HTML for production
        ],
    },
};

module.exports = webpackConfig;