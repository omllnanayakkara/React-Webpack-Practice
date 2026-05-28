const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserMinifierPlugin = require('html-minifier-terser');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    // Entry: Where webpack starts bundling
    entry: './src/index.js',

    // Output: Where the bundled files go
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? '[name].[contenthash].js' : '[name].js',
      clean: true, // Clean the output directory before build
    },

    // Mode: Tells webpack if we're in development or production
    mode: isProduction ? 'production' : 'development',

    // Devtool: For source maps (debugging)
    devtool: isProduction ? 'source-map' : 'eval-source-map',

    // Module: Rules for processing different file types
    module: {
      rules: [
        // JavaScript/JSX rule
        {
          test: /\.jsx?$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-env', '@babel/preset-react'],
            },
          },
        },
        // CSS rule with extraction
        {
          test: /\.css$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
            'postcss-loader',
          ],
        },
        // SCSS rule
        {
          test: /\.scss$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
            'sass-loader',
          ],
        },
        // Image rule with asset modules
        {
          test: /\.(png|jpg|gif|webp)$/,
          type: 'asset',
          parser: {
            dataUrlCondition: {
              maxSize: 8 * 1024, // 8 KB
            },
          },
          generator: {
            filename: 'images/[name].[hash][ext]',
          },
        },
        // Font rule
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/,
          type: 'asset/resource',
          generator: {
            filename: 'fonts/[name].[hash][ext]',
          },
        },
      ],
    },

    // Plugins: Tools that perform actions on bundles
    plugins: [
      // Generate HTML file automatically
      new HtmlWebpackPlugin({
        template: './src/index.html',
        minify: isProduction && {
          removeComments: true,
          collapseWhitespace: true,
        },
      }),

      // Extract CSS into separate files
      ...(isProduction
        ? [
            new MiniCssExtractPlugin({
              filename: 'styles/[name].[contenthash].css',
            }),
          ]
        : []),

      // Minify JavaScript in production
      new TerserMinifierPlugin()
    ],

    // Optimization: Code splitting and minification
    optimization: {
      minimize: isProduction,
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          // Separate vendor libraries
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: 10,
            reuseExistingChunk: true,
          },
          // Common code used in multiple chunks
          common: {
            minChunks: 2,
            priority: 5,
            reuseExistingChunk: true,
          },
        },
      },
    },

    // Resolve: How to resolve modules
    resolve: {
      extensions: ['.js', '.jsx', '.json'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },

    // Dev Server: For development
    devServer: {
      port: 3000,
      hot: true,
      open: true,
      historyApiFallback: true, // For single page apps
      compress: true,
    },

    // Performance: Warnings for large assets
    performance: {
      maxAssetSize: 512000,
      maxEntrypointSize: 512000,
    },
  };
};
