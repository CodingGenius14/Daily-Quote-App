const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

config.resolver = {
  ...config.resolver,
  sourceExts: [
    "expo.ts",
    "expo.tsx",
    "expo.js",
    "expo.jsx",
    "ts",
    "tsx",
    "js",
    "jsx",
    "json",
    "mjs",
  ],
  platforms: ["ios", "android", "web", "windows", "macos"],
};

module.exports = config;
