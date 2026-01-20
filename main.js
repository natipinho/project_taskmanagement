//📝 Exercício 2 — Criar classe TarefaClass
var TaskClass = /** @class */ (function () {
    function TaskClass(id, title, completed, category) {
        this.id = id;
        this.title = title;
        this.completed = false; //inicializará em false porque a tarefa, ao ser criada, não está concluída
        this.category = category;
    }
    TaskClass.prototype.markCompleted = function () {
        this.completed = true;
        this.dateCompleted = new Date();
    };
    return TaskClass;
}());
//📝 Exercício 3 — Array de objetos
var taskList = [
    { id: 1, title: "Study TypeScript", completed: false, category: 'Study' },
    { id: 2, title: "Confirm meeting ", completed: false, category: 'Work' },
    { id: 3, title: "Grocery shop", completed: false, category: 'Personal' }
];
/* ELEMENTOS GLOBAIS */
//acesso de elementos HTML
var input = document.querySelector("#taskInput");
var addButton = document.querySelector("#addBtn");
var list = document.querySelector("#taskList");
var output = document.querySelector("#output");
var searchDiv = document.querySelector('#search-div');
var taskStats = document.querySelector('#task-status');
//elementos do modal
var modal = document.createElement('div');
var modalContent = document.createElement('div');
var editInput = document.createElement("input");
var editOk = document.createElement('button');
var spanClose = document.createElement('span');
//elementos de busca e ordenação
var searchInput = document.createElement('input');
var sortBtn = document.createElement('button');
//📝 Exercício 9 — Contador de pendentes
function pendingStats() {
    var pendingCount = taskList.filter(function (t) { return !t.completed; }).length;
    if (taskStats) {
        taskStats.innerHTML = "You've got <strong>".concat(pendingCount, "</strong> pending tasks");
    }
}
// 📝 Exercício 5, 6 e 7 — Renderização, Estilizar Concluida e Remove Btn
function renderTasks(tasks) {
    if (tasks === void 0) { tasks = taskList; }
    list.innerHTML = "";
    pendingStats();
    tasks.forEach(function (t) {
        var li = document.createElement("li");
        var titleSpan = document.createElement("span");
        titleSpan.textContent = t.title;
        li.classList.add("task-item");
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = t.completed;
        checkbox.onchange = function () { return checkTask(t.id); };
        var span = document.createElement("span");
        // 📝 Exercício 6 — Estilização por estado
        if (t.completed) {
            li.classList.add("completed");
        }
        // 📝 Exercício 7 — Botão Remover
        var listBtnDiv = document.querySelector('#list-btn-div');
        var removeBtn = document.createElement("button");
        removeBtn.classList.add('removeBtn');
        removeBtn.innerHTML = "<i class=\"fa-regular fa-trash-can\"></i>";
        removeBtn.title = "Remove";
        removeBtn.onclick = function () {
            removeTask(t.id);
        };
        //📝 Exercício 8 — Editar título
        var editBtn = document.createElement("button");
        var taskTag = document.createElement('select');
        taskTag.innerText = t.category;
        taskTag.classList.add('category-tag');
        ['Work', 'Study', 'Personal'].forEach(function (cat) {
            var option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            if (cat === t.category)
                option.selected = true; // Serve para definir a cat atual como selecionada
            taskTag.appendChild(option);
        });
        if (t.category === 'Work') {
            taskTag.classList.add('tag-work');
        }
        else if (t.category === 'Study') {
            taskTag.classList.add('tag-study');
        }
        else {
            taskTag.classList.add('tag-personal');
        }
        taskTag.onchange = function () {
            t.category = taskTag.value;
            renderTasks(); // Re-renderiza para atualizar as estatísticas ou cores
        };
        editBtn.classList.add('editBtn');
        editBtn.innerHTML = "<i class=\"fa-regular fa-pen-to-square\"></i>";
        editBtn.addEventListener("click", function () {
            showModal(t);
            renderTasks();
        });
        var controlsDiv = document.createElement("div");
        controlsDiv.classList.add("item-controls");
        controlsDiv.appendChild(taskTag);
        controlsDiv.appendChild(editBtn);
        controlsDiv.appendChild(removeBtn);
        li.prepend(checkbox);
        list.appendChild(li);
        li.appendChild(titleSpan);
        li.appendChild(controlsDiv);
        //📝 Exercício 10 — Data de Conclusão   
        if (t.completed && t.dateCompleted) {
            var dateSpan = document.createElement("span");
            dateSpan.classList.add("date-info");
            // Formatação simples: dia/mês hora:minuto
            var dateFormatted = t.dateCompleted.toLocaleString('pt-PT', {
                day: '2-digit',
                month: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            });
            dateSpan.textContent = " (Completed in: ".concat(dateFormatted, ")");
            li.appendChild(dateSpan);
        }
    });
}
//Início da Criação do Modal
modalContent.className = 'modal-content';
modal.innerHTML = '';
modalContent.appendChild(spanClose);
modalContent.appendChild(editInput);
modalContent.appendChild(editOk);
modal.appendChild(modalContent);
document.body.appendChild(modal);
modal.id = 'modal-container';
modal.style.display = 'none';
spanClose.textContent = 'X';
editOk.textContent = 'OK';
//Função que mostra o modal - será chamado dentro do renderTask()
function showModal(task) {
    editInput.value = task.title;
    editOk.onclick = function () {
        task.title = editInput.value;
        renderTasks();
        modal.style.display = 'none';
    };
    modal.style.display = 'flex';
    spanClose.addEventListener('click', function () {
        modal.style.display = 'none';
    });
    window.addEventListener('click', function (event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}
function checkTask(id) {
    var task = taskList.find(function (t) { return t.id === id; });
    if (task) {
        task.completed = !task.completed;
        if (task.completed) {
            task.dateCompleted = new Date();
        }
        else {
            task.dateCompleted = undefined;
        }
        renderTasks();
    }
}
//📝 Exercício 14 — Pesquisa Dinâmica - criação do input + evento de clique
searchInput.placeholder = 'Search tasks';
searchDiv.appendChild(searchInput);
searchInput.addEventListener('input', function () {
    var taskSearch = taskList.filter(function (t) { return t.title.toLowerCase().includes(searchInput.value.toLowerCase()); });
    renderTasks(taskSearch);
});
// Exercício 7 - função
function removeTask(id) {
    taskList = taskList.filter(function (t) { return t.id !== id; });
    renderTasks();
}
// 📝 Exercício 4 — Adicionar tarefa
addButton.textContent = "+";
addButton.addEventListener("click", function () {
    var taskText = input.value.trim();
    if (taskText === "")
        return;
    var newTask = new TaskClass(Date.now(), taskText, false, 'Work');
    taskList.push(newTask);
    input.value = "";
    renderTasks();
});
renderTasks();
//📝 Exercício 11 — Ordenação Alfabética
sortBtn.classList.add('btn-sort');
sortBtn.textContent = 'Sort A-Z';
sortBtn.title = 'Sort A-Z';
var sortedAZ = true;
searchDiv.appendChild(sortBtn);
sortBtn.addEventListener('click', function () {
    taskList.sort(function (a, b) {
        if (sortedAZ) {
            return a.title.localeCompare(b.title);
        }
        else {
            return b.title.localeCompare(a.title);
        }
    });
    sortedAZ = !sortedAZ;
    sortBtn.textContent = "".concat(sortedAZ ? 'Sort A-Z' : 'Sort Z-A');
    sortBtn.title = "".concat(sortedAZ ? 'Sort A-Z' : 'Sort Z-A');
    renderTasks();
});
// 📝 Exercício 13 — Limpar Todas as Concluídas
var clearDiv = document.querySelector('#clear-div');
var clearCompletedBtn = document.createElement('button');
clearCompletedBtn.textContent = "Clear Completed Tasks";
clearCompletedBtn.classList.add('btn-clear-completed');
clearDiv.appendChild(clearCompletedBtn);
clearCompletedBtn.addEventListener('click', function () {
    taskList = taskList.filter(function (t) { return !t.completed; });
    renderTasks();
});
