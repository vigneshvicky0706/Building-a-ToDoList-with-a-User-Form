const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const confettiBox = document.getElementById("confetti");
const sound = document.getElementById("successSound");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let audioUnlocked = false;

/* Unlock audio */
document.addEventListener("click", () => {
  if (!audioUnlocked) {
    sound.play().then(() => {
      sound.pause();
      sound.currentTime = 0;
      audioUnlocked = true;
    }).catch(() => {});
  }
}, { once: true });

renderTasks();

/* Add task */
addBtn.onclick = () => {
  if (!input.value.trim()) return;
  tasks.push({ text: input.value, completed: false });
  input.value = "";
  saveAndRender();
};

/* Render */
function renderTasks() {
  list.innerHTML = "";
  let completed = 0;

  tasks.forEach((task, index) => {
    if (task.completed) completed++;

    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <button class="icon-btn"><i class="fa-regular fa-circle-check"></i></button>
      <span>${task.text}</span>
      <button class="icon-btn edit"><i class="fa-solid fa-pen"></i></button>
      <button class="icon-btn delete"><i class="fa-solid fa-trash"></i></button>
    `;

    li.querySelector(".fa-circle-check").onclick = () => {
      if (!task.completed) {
        task.completed = true;
        saveAndRender();

        if (completed + 1 === tasks.length) {
          partyTime();
          showCartoon();
        }
      }
    };

    li.querySelector(".edit").onclick = () => {
      const text = prompt("Edit task", task.text);
      if (text) {
        task.text = text;
        saveAndRender();
      }
    };

    li.querySelector(".delete").onclick = () => {
      tasks.splice(index, 1);
      saveAndRender();
    };

    list.appendChild(li);
  });

  updateProgress(completed);
}

function updateProgress(done) {
  progressText.textContent = `${done} / ${tasks.length}`;
  progressFill.style.width =
    tasks.length ? (done / tasks.length) * 100 + "%" : "0%";
}

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

/* 🎉 CENTER BLAST CONFETTI */
function partyTime() {
  const colors = ["#ff4d6d", "#ffd166", "#4cc9f0", "#80ffdb", "#f72585"];
  const app = document.querySelector(".app");
  const rect = app.getBoundingClientRect();

  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  for (let i = 0; i < 180; i++) {
    const conf = document.createElement("span");

    conf.style.left = originX + "px";
    conf.style.top = originY + "px";
    conf.style.background = colors[Math.floor(Math.random() * colors.length)];
    conf.style.setProperty("--x", `${(Math.random() - 0.5) * 420}px`);

    confettiBox.appendChild(conf);
    setTimeout(() => conf.remove(), 3000);
  }

  playSound();
}

function playSound() {
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

/* Cartoon popup */
function showCartoon() {
  const cartoon = document.getElementById("cartoon");
  cartoon.classList.add("show");

  setTimeout(() => {
    cartoon.classList.remove("show");
    cartoon.classList.add("hide");
  }, 3000);
}
