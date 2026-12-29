/**
 * A model representing a Project in a portfolio
 */
class Project {
  constructor(title, type, featured, description, media, links) {
    this.title = title;
    this.type = type;
    this.featured = featured;
    this.description = description;
    this.media = media;
    this.links = links;
  }
}

export { Project };
