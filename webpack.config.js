const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = (env, argv) => {
  const mode = argv.mode || "development";
  const isProd = mode === "production";

  return {
    mode,
    devtool: isProd ? false : "eval-source-map",
    entry: "./src/index.js",
    output: {
      filename: isProd ? "js/[name].[contenthash:8].js" : "main.js",
      path: path.resolve(__dirname, "dist"),
      clean: true,
    },
    module: {
      rules: [
        {
          test: /\.(sa|sc|c)ss$/i,
          use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: "asset/resource",
          generator: {
            filename: "fonts/[name].[hash:8][ext]",
          },
        },
      ],
    },
    devServer: {
      static: {
        directory: path.join(__dirname, "./"),
        watch: false,
      },
      port: 8080,
      open: false,
      hot: true,
      watchFiles: ["index.html"],
      proxy: [
        {
          context: ["/users"],
          target: "http://localhost:3000",
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: "./index.html",
        favicon: "./favicon.ico",
      }),
      new MiniCssExtractPlugin({
        filename: isProd ? "css/[name].[contenthash:8].css" : "css/main.css",
      }),
    ],
  };
};
