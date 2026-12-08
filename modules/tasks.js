//Crea y exporta: addTask(...), deleteTask(...), getTasks()
const tasks = []

function addTask(task) {
  tasks.push(task)
}

function deleteTask(task) {
  const index = tasks.indexOf(task)
  if (index !== -1) {
    tasks.splice(index, 1)
  }
}

function getTasks() {
  return tasks
}

module.exports = { addTask, deleteTask, getTasks }