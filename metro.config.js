const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require("nativewind/metro");

const defaultConfig = getDefaultConfig(__dirname);

defaultConfig.resolver.alias = {
  '@src': './src',
};

// module.exports = defaultConfig;
 module.exports = withNativeWind(defaultConfig, { input: "./global.css" });
