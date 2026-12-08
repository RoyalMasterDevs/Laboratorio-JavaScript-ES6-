// Crear y exportar las siguientes funciones: saveData(key, value), getData(key), removeData(key)
const storage = {}

function saveData(key, value) {
  storage[key] = value
}

function getData(key) {
  return storage[key]
}

function removeData(key) {
  delete storage[key]
}

module.exports = { saveData, getData, removeData }