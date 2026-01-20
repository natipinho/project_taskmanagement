/* DEFINIÇÕES DE DADOS */
//📝 Exercício 1 — Criar interface Tarefa
type Category = 'Work' | 'Study' | 'Personal';

interface Task {
  id: number;
  title: string;
  completed: boolean;
  dateCompleted?: Date;
  category: Category;
}

//📝 Exercício 2 — Criar classe TarefaClass
class TaskClass implements Task {
  id: number;
  title: string;
  completed: boolean;
  dateCompleted?: Date;
  category: Category;

  constructor(id: number, title: string, completed: boolean, category: Category) {
    this.id = id;
    this.title = title;
    this.completed = false; //inicializará em false porque a tarefa, ao ser criada, não está concluída
    this.category = category;
  }

  markCompleted() {
    this.completed = true;

    this.dateCompleted = new Date();
  }
}

//📝 Exercício 3 — Array de objetos
let taskList: Task[] = [
  { id: 1, title: "Study TypeScript", completed: false, category: 'Study' },
  { id: 2, title: "Confirm meeting ", completed: false, category: 'Work' },
  { id: 3, title: "Grocery shop", completed: false, category: 'Personal' }
];


/* ELEMENTOS GLOBAIS */
//acesso de elementos HTML
const input = document.querySelector("#taskInput") as HTMLInputElement;
const addButton = document.querySelector("#addBtn") as HTMLButtonElement;
const list = document.querySelector("#taskList") as HTMLUListElement;
const output = document.querySelector("#output") as HTMLDivElement;
const searchDiv = document.querySelector('#search-div') as HTMLDivElement;
const taskStats = document.querySelector('#task-status') as HTMLDivElement;

//elementos do modal
const modal = document.createElement('div') as HTMLDivElement;
const modalContent = document.createElement('div') as HTMLDivElement;
const editInput = document.createElement("input") as HTMLInputElement;
const editOk = document.createElement('button') as HTMLButtonElement;
const spanClose = document.createElement('span') as HTMLSpanElement;

//elementos de busca e ordenação
const searchInput = document.createElement('input') as HTMLInputElement;
const sortBtn = document.createElement('button') as HTMLButtonElement;


//📝 Exercício 9 — Contador de pendentes
function pendingStats() {
  const pendingCount = taskList.filter(t => !t.completed).length;

  if (taskStats) {
    taskStats.innerHTML = `You've got <strong>${pendingCount}</strong> pending tasks`;
  }
}

// 📝 Exercício 5, 6 e 7 — Renderização, Estilizar Concluida e Remove Btn
function renderTasks(tasks: Task[] = taskList) {
  list.innerHTML = "";

  pendingStats();

  tasks.forEach((t) => {
    const li = document.createElement("li");
    const titleSpan = document.createElement("span");
    titleSpan.textContent = t.title;
    li.classList.add("task-item");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = t.completed;
    checkbox.onchange = () => checkTask(t.id);

    const span = document.createElement("span");

    // 📝 Exercício 6 — Estilização por estado
    if (t.completed) {
      li.classList.add("completed");
    }

    // 📝 Exercício 7 — Botão Remover
    const listBtnDiv = document.querySelector('#list-btn-div') as HTMLDivElement;
    const removeBtn = document.createElement("button") as HTMLButtonElement;
    removeBtn.classList.add('removeBtn');
    removeBtn.innerHTML = `<i class="fa-regular fa-trash-can"></i>`;
    removeBtn.title = "Remove";

    removeBtn.onclick = () => {
      removeTask(t.id);
    };

    //📝 Exercício 8 — Editar título
    const editBtn = document.createElement("button") as HTMLButtonElement;
    const taskTag = document.createElement('select') as HTMLSelectElement;
    taskTag.innerText = t.category;
    taskTag.classList.add('category-tag');

    ['Work', 'Study', 'Personal'].forEach(cat => {
      const option = document.createElement('option');
      option.value = cat;
      option.textContent = cat;
      if (cat === t.category) option.selected = true; // Serve para definir a cat atual como selecionada
      taskTag.appendChild(option);
    });

    if (t.category === 'Work') {
      taskTag.classList.add('tag-work');
    } else if (t.category === 'Study') {
      taskTag.classList.add('tag-study');
    } else {
      taskTag.classList.add('tag-personal');
    }
taskTag.onchange = () => {
  t.category = taskTag.value as Category;
  renderTasks(); // Re-renderiza para atualizar as estatísticas ou cores
};

    editBtn.classList.add('editBtn');
    editBtn.innerHTML = `<i class="fa-regular fa-pen-to-square"></i>`;

    editBtn.addEventListener("click", () => {
      showModal(t);
      renderTasks();
    })

const controlsDiv = document.createElement("div");
controlsDiv.classList.add("item-controls");

controlsDiv.appendChild(taskTag);
controlsDiv.appendChild(editBtn);
controlsDiv.appendChild(removeBtn);

    li.prepend(checkbox);
    list.appendChild(li);
    li.appendChild(titleSpan)
    li.appendChild(controlsDiv);
    

    //📝 Exercício 10 — Data de Conclusão   

    if (t.completed && t.dateCompleted) {
      const dateSpan = document.createElement("span");
      dateSpan.classList.add("date-info");

      // Formatação simples: dia/mês hora:minuto
      const dateFormatted = t.dateCompleted.toLocaleString('pt-PT', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });

      dateSpan.textContent = ` (Completed in: ${dateFormatted})`;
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
spanClose.textContent = 'X'
editOk.textContent = 'OK'

//Função que mostra o modal - será chamado dentro do renderTask()
function showModal(task: TaskClass) {
  editInput.value = task.title;

  editOk.onclick = () => {
    task.title = editInput.value;
    renderTasks();
    modal.style.display = 'none';
  }

  modal.style.display = 'flex';

  spanClose.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });
}

function checkTask(id: number) {
  const task = taskList.find(t => t.id === id);

  if (task) {
    task.completed = !task.completed;

    if (task.completed) {
      task.dateCompleted = new Date();
    } else {
      task.dateCompleted = undefined;
    }
    renderTasks();
  }
}

//📝 Exercício 14 — Pesquisa Dinâmica - criação do input + evento de clique
searchInput.placeholder = 'Search tasks';
searchDiv.appendChild(searchInput);

searchInput.addEventListener('input', () => {
  let taskSearch = taskList.filter(t => t.title.toLowerCase().includes(searchInput.value.toLowerCase()));
  renderTasks(taskSearch);
});

// Exercício 7 - função
function removeTask(id: number) {
  taskList = taskList.filter(t => t.id !== id);
  renderTasks();
}

// 📝 Exercício 4 — Adicionar tarefa
addButton.textContent = "+";

addButton.addEventListener("click", () => {
  const taskText: string = input.value.trim();

  if (taskText === "") return;

  const newTask = new TaskClass(Date.now(), taskText, false, 'Work');
  taskList.push(newTask);

  input.value = "";
  renderTasks();
});

renderTasks();

//📝 Exercício 11 — Ordenação Alfabética
sortBtn.classList.add('btn-sort');
sortBtn.textContent = 'Sort A-Z';
sortBtn.title = 'Sort A-Z';
let sortedAZ = true;

searchDiv.appendChild(sortBtn);

sortBtn.addEventListener('click', () => {
  taskList.sort((a, b) => {
    if (sortedAZ) {
      return a.title.localeCompare(b.title);
    } else {
      return b.title.localeCompare(a.title);
    }
  });
  sortedAZ = !sortedAZ;
  sortBtn.textContent = `${sortedAZ ? 'Sort A-Z' : 'Sort Z-A'}`;
  sortBtn.title = `${sortedAZ ? 'Sort A-Z' : 'Sort Z-A'}`;
  renderTasks();
});


// 📝 Exercício 13 — Limpar Todas as Concluídas
const clearDiv = document.querySelector ('#clear-div') as HTMLDivElement;
const clearCompletedBtn = document.createElement('button') as HTMLButtonElement;
clearCompletedBtn.textContent = "Clear Completed Tasks";
clearCompletedBtn.classList.add('btn-clear-completed');


clearDiv.appendChild(clearCompletedBtn);

clearCompletedBtn.addEventListener('click', () => {
  taskList = taskList.filter(t => !t.completed);
  
  renderTasks();
});



