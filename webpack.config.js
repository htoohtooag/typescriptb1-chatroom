const path = require('path');
module.exports = {
    entry: {
        app: "./src-client/app.ts",
        appimg: "./src-client/appimg.ts",
    },
    mode: 'development',                 //  production , add this line from ( https://webpack.js.org/ > Documentation > Configration > mode > usage>
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: "asset/resource"
            }
        ],
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js'],
    },
    output: {
        filename: '[name].js', // eg. app.js , appimg.js
        path: path.resolve(__dirname, 'public/static'),   // change to public
    },
    devServer: {
        static: {
            directory: path.join(__dirname, 'public'),
        },
        compress: true,
        port: 9000,
    },
};