module.exports = function (eleventyConfig) {
  eleventyConfig.ignores.add("_posts/**");
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("feed.xml");

  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy({ "css/styles.css": "css/styles.css" });
  eleventyConfig.addPassthroughCopy({ "js/scripts.js": "js/scripts.js" });

  eleventyConfig.addFilter("date_to_rfc822", function (value) {
    const date = value ? new Date(value) : new Date();
    return date.toUTCString();
  });

  eleventyConfig.addFilter("xml_escape", function (value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  });

  eleventyConfig.addFilter("prepend", function (value, prefix) {
    return `${prefix ?? ""}${value ?? ""}`;
  });

  eleventyConfig.addFilter("hex_to_rgb", function (hexval) {
    const value = String(hexval ?? "").replace(/^#/, "");
    const parts = value.length % 2 === 0 ? value.match(/../g) : value.match(/./g);
    return (parts ?? []).map((color) => parseInt(color.length === 1 ? color + color : color, 16));
  });

  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data"
    },
    htmlTemplateEngine: "liquid",
    markdownTemplateEngine: "liquid",
    templateFormats: ["html", "md", "markdown", "liquid", "xml"],
    pathPrefix: "/agency-jekyll-theme/"
  };
};
