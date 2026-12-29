module.exports = { outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      { source: "/artists.html", destination: "/artists", permanent: true },
      {
        source: "/competition.html",
        destination: "/competition",
        permanent: true,
      },
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/karma-canvas.html",
        destination: "/karma-canvas",
        permanent: true,
      },
      {
        source: "/monthly-blog.html",
        destination: "/monthly-blog",
        permanent: true,
      },
      {
        source: "/spirituality.html",
        destination: "/spirituality",
        permanent: true,
      },
      {
        source: "/tutorial-hub.html",
        destination: "/tutorial-hub",
        permanent: true,
      },
    ];
  },
};

