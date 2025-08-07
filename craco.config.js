module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.module.rules.forEach(rule => {
        if (rule.oneOf) {
          rule.oneOf.forEach(one => {
            if (one.test && one.test.toString().includes('css')) {
              if (one.exclude) {
                one.exclude.push(/leaflet/);
              } else {
                one.exclude = [/leaflet/];
              }
            }
          });
        }
      });
      return webpackConfig;
    }
  }
};
