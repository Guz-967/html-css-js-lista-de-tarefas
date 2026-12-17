class Task {
    static countId = 1
    completed = false
    priority = "Low"

    constructor(description) {
        this.id = Task.countId++
        this.description = description
    }
}

let tasksArray = []

function createObjectTask(description) {
    let task = new Task(description)
    return task
}

function pressEnter(event) {
    if (event.key == 'Enter') {
        verifyFields()
    }
}

function verifyFields() {
    let desc = document.querySelector("#description")
    let prio = document.querySelector('input[name="option"]:checked')

    if (desc.value.trim() === "") {
        alert("Descrição inválida")
    } else if (!prio) {
        alert("Adicione o nível de prioridade")
    } else {
        createTask(desc)
    }
}

document.querySelector("#addTask").addEventListener("click", verifyFields)

function createTask(desc) {
    let task = createObjectTask(desc.value)
    verifyPriority(task)
    sortTasks(task, tasksArray)

    desc.value = ""
}

function addTaskToDOM(listElement, taskObject) {
    let [check, label] = createCheckbox(taskObject)
    listElement.prepend(label)
    listElement.prepend(check)

    if (taskObject.completed == true) {
        check.checked = true
    }

    let button = document.createElement('button')
    let edit = document.createElement('button')
    edit.type = "button"
    edit.classList.add('editTaskButton')
    button.classList.add('botaoExcluirTarefa')
    button.type = "button"
    listElement.append(edit, button)

    button.addEventListener('click', () => { deleteTask(taskObject) })
    edit.addEventListener('click', () => { editTask(listElement, taskObject) })
    check.addEventListener('change', () => { verifyCompletedTask(check, listElement, taskObject) })
}

function createCheckbox(taskObject) {
    let check = document.createElement('input')
    check.type = 'checkbox'
    check.name = 'marcar'
    check.id = `marcar: ${taskObject.id}`
    check.classList.add("customCheckbox")

    let label = document.createElement('label')
    label.htmlFor = check.id
    label.classList.add("customLabel")

    return [check, label]
}

// Adds the task to the array, sorts it by priority, and updates the list
function sortTasks(task, generalArray) {
    generalArray.push(task)
    const sortPriorities = { "High": 2, "Medium": 1, "Low": -1 }

    generalArray.sort((t1, t2) => {
        return sortPriorities[t2.priority] - sortPriorities[t1.priority]
    })

    verifyFilters()
    saveTasks()
}


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasksArray))
}

// Retrieves saved tasks from LocalStorage and restores the ID counter
function loadTasks() {
    let savedTasks = localStorage.getItem("tasks")

    if (savedTasks != null) {
        tasksArray = JSON.parse(savedTasks)
    } else {
        tasksArray = []
    }

    if (tasksArray.length > 0) {
        Task.countId = Math.max(...tasksArray.map(item => item.id)) + 1
    }

    rebuildList(tasksArray)

}

document.addEventListener('DOMContentLoaded', loadTasks)

// Clears the current list and rebuilds it using the received array
function rebuildList(generalArray) {
    let ul = document.querySelector("#tasksField")
    ul.innerHTML = ''

    if (generalArray.length === 0) {
        let noTasksEl = document.createElement("li")
        noTasksEl.innerText = "Sua lista não tem nenhuma tarefa no momento."
        ul.appendChild(noTasksEl)

        return
    }

    for (let c = 0; c < generalArray.length; c++) {
        renderList(generalArray[c])
    }
}

let statusFilter
let priorityFilter

// Applies the selected status and priority filters to the tasks array
function verifyFilters() {
    let filteredArray = []
    for (let c = 0; c < tasksArray.length; c++) {
        if ((statusFilter == undefined || tasksArray[c].completed === statusFilter) && (priorityFilter == undefined || tasksArray[c].priority === priorityFilter)) {
            filteredArray.push(tasksArray[c])
        }
    }

    if (tasksArray.length === 0 || filteredArray.length > 0) {
        rebuildList(filteredArray)
    } else {
        let ul = document.querySelector("#tasksField")
        ul.innerHTML = "<li>Nenhuma tarefa encontrada.</li>"
    }
}


function filterAllTasks() {
    let filter = document.querySelector("#todas")

    if (filter.classList.contains("filterSelectedNav")) {
        filter.classList.remove("filterSelectedNav")
    } else {
        statusFilter = undefined
        priorityFilter = undefined

        document.querySelector("#pendentes").classList.remove("filterSelectedNav")
        document.querySelector("#concluidas").classList.remove("filterSelectedNav")
        document.querySelector("#filterLowNav").classList.remove("priorityFilterSelected")
        document.querySelector("#filterMediumNav").classList.remove("priorityFilterSelected")
        document.querySelector("#filterHighNav").classList.remove("priorityFilterSelected")

        filter.classList.add("filterSelectedNav")
    }

    verifyFilters()
}

function filterPendingTasks() {
    let filter = document.querySelector("#pendentes")

    if (filter.classList.contains("filterSelectedNav")) {
        statusFilter = undefined
        filter.classList.remove("filterSelectedNav")
    } else {
        statusFilter = false

        document.querySelector("#todas").classList.remove("filterSelectedNav")
        document.querySelector("#concluidas").classList.remove("filterSelectedNav")
        filter.classList.add("filterSelectedNav")
    }

    verifyFilters()
}

function filterCompletedTasks() {
    let filter = document.querySelector("#concluidas")

    if (filter.classList.contains("filterSelectedNav")) {
        statusFilter = undefined
        filter.classList.remove("filterSelectedNav")
    } else {
        statusFilter = true

        document.querySelector("#todas").classList.remove("filterSelectedNav")
        document.querySelector("#pendentes").classList.remove("filterSelectedNav")
        filter.classList.add("filterSelectedNav")
    }

    verifyFilters()
}

function filterLowTasks() {
    let filter = document.querySelector("#filterLowNav")

    if (filter.classList.contains("priorityFilterSelected")) {
        priorityFilter = undefined
        filter.classList.remove("priorityFilterSelected")
    } else {
        priorityFilter = "Low"

        document.querySelector("#filterMediumNav").classList.remove("priorityFilterSelected")
        document.querySelector("#filterHighNav").classList.remove("priorityFilterSelected")
        filter.classList.add("priorityFilterSelected")
    }

    verifyFilters()
}


function filterMediumTasks() {
    let filter = document.querySelector("#filterMediumNav")

    if (filter.classList.contains("priorityFilterSelected")) {
        priorityFilter = undefined
        filter.classList.remove("priorityFilterSelected")
    } else {
        priorityFilter = "Medium"

        document.querySelector("#filterHighNav").classList.remove("priorityFilterSelected")
        document.querySelector("#filterLowNav").classList.remove("priorityFilterSelected")
        filter.classList.add("priorityFilterSelected")
    }

    verifyFilters()
}

function filterHighTasks() {
    let filter = document.querySelector("#filterHighNav")

    if (filter.classList.contains("priorityFilterSelected")) {
        priorityFilter = undefined
        filter.classList.remove("priorityFilterSelected")
    } else {
        priorityFilter = "High"

        document.querySelector("#filterMediumNav").classList.remove("priorityFilterSelected")
        document.querySelector("#filterLowNav").classList.remove("priorityFilterSelected")
        filter.classList.add("priorityFilterSelected")
    }

    verifyFilters()
}

function renderList(task) {
    let ul = document.querySelector("#tasksField")
    let li = document.createElement("li")
    let textLi = document.createElement("span")
    let textPriority = document.createElement("span")
    let priorityLevelEl = document.createElement("span")
    textLi.classList.add("customText")
    li.classList.add("tasksClass")


    switch (task.priority) {
        case "Low":
            priorityLevelEl.innerText = "Baixa"
            priorityLevelEl.classList.add("lowPriorityEl")
            li.classList.add("taskLow")
            break
        case "Medium":
            priorityLevelEl.innerText = "Média"
            priorityLevelEl.classList.add("mediumPriorityEl")
            li.classList.add("taskMedium")
            break
        case "High":
            priorityLevelEl.innerText = "Alta"
            priorityLevelEl.classList.add("highPriorityEl")
            li.classList.add("taskHigh")
            break
        default:
            alert("ERRO INESPERADO")
    }

    if (task.completed == true) {
        textLi.classList.add("taskDoneText")
    }

    textLi.textContent = task.description
    textPriority.textContent = `- Nivel de Prioridade: `
    textPriority.classList.add("textPriority")
    li.appendChild(textLi)
    li.appendChild(textPriority)
    li.append(priorityLevelEl)
    ul.appendChild(li)
    addTaskToDOM(li, task)

}

function deleteTask(tarefa) {
    for (let c = 0; c < tasksArray.length; c++) {
        if (tasksArray[c].id == tarefa.id) {
            tasksArray.splice(c, 1)
            break
        }
    }

    alert("Tarefa excluída")
    verifyFilters()
    saveTasks()
}

// Toggles between editing a task and canceling the editing process
function editTask(listElement, taskObject) {
    if (listElement.querySelector(".inputEdit")) {
        alert("Desfazendo edição")
        let editTaskEl = listElement.querySelector(".cancelEditButton")
        let oldText = document.createElement('span')

        editTaskEl.classList.remove("cancelEditButton")
        editTaskEl.classList.add("editTaskButton")
        oldText.classList.add("customText")
        oldText.textContent = taskObject.description

        if (oldText.completed) {
            oldText.classList.add("taskDoneText")
        }
        listElement.querySelector(".inputEdit").replaceWith(oldText)
        listElement.querySelector(".customCheckbox").disabled = false
    } else {
        listElement.querySelector(".customCheckbox").disabled = true
        let editField = document.createElement('input')
        let cancelEdit = listElement.querySelector(".editTaskButton")

        cancelEdit.classList.remove("editTaskButton")
        cancelEdit.classList.add("cancelEditButton")

        editField.classList.add("inputEdit")
        editField.value = taskObject.description
        editField.placeholder = "Editando tarefa..."

        listElement.querySelector(".customText").replaceWith(editField)
        listElement.querySelector(".inputEdit").addEventListener('keyup', event => {
            if (event.key === "Enter") {
                sendTask(listElement, taskObject)
                alert("Tarefa editada com sucesso!")
            }
        })

    }

}

function sendTask(listElement, taskObject) {
    let newDesc = document.createElement('span')
    let content = listElement.querySelector(".inputEdit").value.trim()

    if (content.length <= 0) {
        alert("Descrição inválida")
    } else {
        let noEdit = listElement.querySelector(".cancelEditButton")

        taskObject.description = content
        newDesc.classList.add("customText")
        newDesc.textContent = content

        if (taskObject.completed) {
            newDesc.classList.add("taskDoneText")
        }

        listElement.querySelector(".inputEdit").replaceWith(newDesc)
        noEdit.classList.remove("cancelEditButton")
        noEdit.classList.add("editTaskButton")
        listElement.querySelector(".customCheckbox").disabled = false
        saveTasks()
    }


}


function verifyPriority(task) {
    let prio = document.querySelector('input[name="option"]:checked')

    switch (prio.value) {
        case "Low":
            task.priority = "Low"
            break
        case "Medium":
            task.priority = "Medium"
            break
        case "High":
            task.priority = "High"
            break
        default:
            alert("ERRO INSPERADO")
    }
}


document.querySelector("#description").addEventListener('keyup', pressEnter)

// Update the task completion status and save the changes
function verifyCompletedTask(input, listElement, task) {
    if (input.checked) {
        listElement.querySelector(".customText").classList.add('taskDoneText')
        task.completed = true
    } else {
        listElement.querySelector(".customText").classList.remove('taskDoneText')
        task.completed = false
    }

    saveTasks()
}