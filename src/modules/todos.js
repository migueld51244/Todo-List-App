function Todo(name) {
  this.name = name;
  this.id = crypto.randomUUID();
  this.todos = [];
  this.active = true;
}

function createTodo(name) {
  return new Todo(name);
}

export { Todo, createTodo };
