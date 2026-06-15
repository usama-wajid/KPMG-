const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');

module.exports = {
  webpack: {
    configure: webpackConfig => {
      webpackConfig.plugins.push(new NodePolyfillPlugin());

      return webpackConfig;
    },
  },
};
