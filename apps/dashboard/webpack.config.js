const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const webpack =require("webpack")
const ENV = process.env.APP_ENV || "dev"; // dev | qa | prod

require("dotenv").config({
  path: path.resolve(__dirname, `.env.${ENV}`),
});

module.exports = {
  mode: ENV === "prod" ? "production" : "development",
  entry: path.resolve(__dirname, "./app/entry.client.tsx"),
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    publicPath: "auto",
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "remote",
      filename: "remoteEntry.js",
      exposes: {
        "./Dashboard": "./app/bootstrap.tsx",
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.3.1",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^18.3.1",
        },
      },
    }),
    new HtmlWebpackPlugin({
      template: "./app/index.html",
    }),
    new webpack.DefinePlugin({
      'process.env.VITE_CS_MODE_BASE_NAME': JSON.stringify(process.env.VITE_CS_MODE_BASE_NAME),
      'process.env.VITE_ESTIMATION_SERVICE_BASE_URL': JSON.stringify(process.env.VITE_ESTIMATION_SERVICE_BASE_URL),
      // Add other environment variables as needed
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
      'process.env.VITE_CW_BACKEND_URL': JSON.stringify(process.env.VITE_CW_BACKEND_URL),
    }),
  ],

  
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
    alias: {
      "@libs/ui": path.resolve(__dirname, "../../libs/ui/src"),
      "@libs/auth": path.resolve(__dirname, "../../libs/auth/src"),
      '@libs/store': path.resolve(__dirname, "../../libs/store/src"),
      '@libs/services': path.resolve(__dirname, "../../libs/services/index.ts"),
      '@libs/utils': path.resolve(__dirname, "../../libs/utils")
    },
  },
  module: {
    rules: [
      {
        test: /\.(js|ts|tsx)$/,
        exclude: /node_modules/,
        use: "ts-loader",
      },
      {
              test: /\.css$/i,
              include: [
                path.resolve(__dirname, "src"), // app CSS
                path.resolve(__dirname, "../../styles"), // global Tailwind CSS
                path.resolve(__dirname, "../../libs/ui/src"), // shared UI lib
                path.resolve(__dirname, "../../libs/auth/src"), // shared Auth lib
                path.resolve(__dirname, "../../node_modules/primereact/resources"), // PrimeReact CSS
                path.resolve(__dirname, "../../node_modules/primeicons"), // PrimeIcons CSS
              ],
              use: [
                "style-loader",
                {
                  loader: "css-loader",
                  options: { importLoaders: 1 },
                },
                {
                  loader: "postcss-loader",
                  options: {
                    postcssOptions: {
                      plugins: [
                        require('@tailwindcss/postcss')(), // Tailwind v4 plugin
                      ],
                    },
                  },
                },
              ],
      },
      // Vendor CSS (like PrimeReact, PrimeIcons)
       {
        test: /\.css$/i,
        include: /node_modules/,
        use: ["style-loader", "css-loader"],
      },

      // ✅ Handle fonts/icons from primeicons
      {
        test: /\.(woff(2)?|ttf|eot|svg)$/,
        type: "asset/resource",
        generator: {
          filename: "static/fonts/[name][ext]",
        },
      },
    ],
  },
  devServer: {
    static: path.resolve(__dirname, "dist"),
    port: 8081,
    historyApiFallback: true,
    open: true,
  },
};
