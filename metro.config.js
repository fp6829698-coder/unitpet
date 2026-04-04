const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add support for additional file extensions
config.resolver.assetExts.push(
  // Images
  'png',
  'jpg',
  'jpeg',
  'gif',
  'bmp',
  'ico',
  'svg',
  'webp',
  // Fonts
  'ttf',
  'otf',
  'woff',
  'woff2'
);

// Add support for TypeScript files
config.resolver.sourceExts.push('ts', 'tsx');

// Configure watch folders
config.watchFolders = [__dirname];

module.exports = config;
