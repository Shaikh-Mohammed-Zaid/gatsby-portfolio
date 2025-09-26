import path from "path"

export async function createPages({ graphql, actions }) {
  const { createPage } = actions

  const result = await graphql(`
    {
      allMarkdownRemark {
        nodes {
          frontmatter {
            slug
          }
        }
      }
    }
  `)

  if (result.errors) {
    throw result.errors
  }

  const projects = result.data.allMarkdownRemark.nodes

  projects.forEach(node => {
    createPage({
      path: `/projects/${node.frontmatter.slug}`,
      component: path.resolve("./src/templates/projects-details.js"),
      context: { slug: node.frontmatter.slug },
    })
  })
}
