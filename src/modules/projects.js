function Project(name) {
  this.name = name;
  this.id = crypto.randomUUID();
  this.todos = [];
  this.active = true;
}

function createProject(name) {
  return new Project(name);
}

export { Project, createProject };
