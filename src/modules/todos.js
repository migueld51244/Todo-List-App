function Todo(name, desc, priority, due, notes) {
  this.name = name;
  this.id = crypto.randomUUID();
  this.description = desc;
  this.priority = priority;
  this.description = desc;
  this.date = due;
  this.notes = notes;
  this.active = true;
}

function createTodo(name, desc, priority, due, notes) {
  return new Todo(name, desc, priority, due, notes);
}

export { Todo, createTodo };
