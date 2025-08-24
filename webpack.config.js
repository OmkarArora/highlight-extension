const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
	entry: {
		popup: "./src/popup/index.tsx",
		fullview: "./src/fullview/index.tsx",
		content: "./src/content/index.ts",
		background: "./src/background/index.ts",
	},
	output: {
		path: path.resolve(__dirname, "dist"),
		filename: "[name].js",
		clean: true,
	},
	module: {
		rules: [
			{
				test: /\.tsx?$/,
				use: "ts-loader",
				exclude: /node_modules/,
			},
			{
				test: /\.css$/,
				use: ["style-loader", "css-loader"],
			},
		],
	},
	resolve: {
		extensions: [".tsx", ".ts", ".js"],
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: "./src/popup/popup.html",
			filename: "popup.html",
			chunks: ["popup"],
		}),
		new HtmlWebpackPlugin({
			template: "./src/fullview/fullview.html",
			filename: "fullview.html",
			chunks: ["fullview"],
		}),
		new CopyWebpackPlugin({
			patterns: [
				{ from: "manifest.json", to: "manifest.json" },
				{ from: "src/content/content.css", to: "content.css" },
			],
		}),
	],
	optimization: {
		splitChunks: false,
	},
};
