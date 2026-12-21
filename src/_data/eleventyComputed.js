module.exports = {
  site: (data) => ({
    ...data.site,
    time: new Date(),
    data: {
      template: data.template
    },
    posts: data.projects
  })
};
