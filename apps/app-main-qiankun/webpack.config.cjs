const path = require('node:path');
const { VueLoaderPlugin } = require('vue-loader');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');

module.exports = (_, { mode }) => {
  return {
    mode: 'development',
    entry: './src/app/main.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      publicPath: '/',
    },
    resolve: {
      extensions: ['.ts', '.tsx', '.vue', '.js', '.jsx', '.scss', '.css'],
      mainFiles: ['index'],
      alias: { '@': path.resolve(__dirname, './src') },
    },
    devServer: {
      port: 4000,
      // open: true,
      historyApiFallback: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    },
    module: {
      rules: [
        {
          test: /\.vue$/,
          use: ['vue-loader'],
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.(png|jpg|jpeg|gif|svg|webp)$/i,
          type: 'asset', // 用内置asset 处理图片
          // 10kb  单位是b  字节byte  乘1024 转 kb了
          parser: { dataUrlCondition: { maxSize: 10 * 1024 } },
          generator: { filename: 'img/[name]_[contenthash:8][ext][query]' },
        },
      ],
    },
    plugins: [
      new VueLoaderPlugin(),
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, './public/index.html'),
        // title: process?.env?.APP_TITLE,
        // favicon: path.resolve(__dirname, './public/favicon.ico'),
        // templateParameters: { faviconVersion: pkg.version },
      }),
      new webpack.DefinePlugin({
        __VUE_OPTIONS_API__: true,
        __VUE_PROD_DEVTOOLS__: true,
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: true,
      }),
    ],
  };
};
