
// 获取网页中的各个元素
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

// 读取之前保存的任务
let tasks = JSON.parse(localStorage.getItem("myTasks") || "[]");

// 自动保存任务
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// 添加任务
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("请输入待办事项！");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
    taskInput.focus();
}

// 删除任务
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// 切换任务完成状态
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// 显示所有任务
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // 创建勾选框
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onchange = () => toggleTask(index);

        // 创建任务文字
        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // 创建删除按钮
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "删除";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteTask(index);

        // 将元素放入任务列表
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });

    // 统计任务数量
    const completedCount = tasks.filter(
        task => task.completed
    ).length;

    taskCount.textContent =
        `共 ${tasks.length} 项任务 · ` +
        `已完成 ${completedCount} 项 · ` +
        `未完成 ${tasks.length - completedCount} 项`;
}

// 点击添加按钮
addButton.addEventListener("click", addTask);

// 按回车键也可以添加任务
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// 网页打开时自动显示任务
renderTasks();
