/* ============================
   STORAGE.JS – HANDLES ALL LOCALSTORAGE OPERATIONS
   ============================ */

// Save data to localStorage
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Get data from localStorage
function getData(key) {
    let data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// Add a new record to an array in localStorage
function addData(key, newItem) {
    let list = getData(key);
    list.push(newItem);
    saveData(key, list);
}

// Find a single record by key/value
function findData(key, field, value) {
    let list = getData(key);
    return list.find(item => item[field] === value);
}

// Update a record
function updateData(key, field, value, newData) {
    let list = getData(key);
    let index = list.findIndex(item => item[field] === value);

    if (index !== -1) {
        list[index] = { ...list[index], ...newData };
        saveData(key, list);
        return true;
    }

    return false;
}

// Delete a record
function deleteData(key, field, value) {
    let list = getData(key);
    let filtered = list.filter(item => item[field] !== value);
    saveData(key, filtered);
}

