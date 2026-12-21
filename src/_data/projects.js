const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");

module.exports = function () {
  const postsDir = path.join(__dirname, "..", "_posts");

  return fs
    .readdirSync(postsDir)
    .filter((file) => /\.(md|markdown)$/.test(file))
    .map((file) => {
      const source = fs.readFileSync(path.join(postsDir, file), "utf8");
      const parsed = matter(source);

      return {
        ...parsed.data,
        content: parsed.content.trim() || parsed.data.description || "",
        url: `/portfolio/${file.replace(/\.(md|markdown)$/, "")}/`,
        date: new Date(parsed.data.date),
        modal_id: parsed.data["modal-id"],
        project_date: parsed.data["project-date"],
        tags: parsed.data.tags || [],
        categories: parsed.data.categories || []
      };
    })
    .sort((a, b) => b.date - a.date);
};
