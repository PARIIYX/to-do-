// انتخاب عناصر اصلی
const form = document.querySelector(".input-field");
const input = document.querySelector("input");
const tasklist = document.querySelector(".task-list");

// افزودن تسک جدید
function addTask(event) {
  event.preventDefault();
  const inputValue = input.value.trim();
  if (!inputValue) return;

  const listItem = document.createElement('li');
  const taskDiv = document.createElement('div');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  const taskName = document.createElement('span');
  taskName.innerText = inputValue;
  const deletebutton = document.createElement('button');

  taskDiv.classList.add('task-info');
  deletebutton.classList.add('delete');
  deletebutton.innerHTML = '<i class="fa-solid fa-trash"></i>';

  tasklist.appendChild(listItem);
  listItem.appendChild(taskDiv);
  listItem.appendChild(deletebutton);
  taskDiv.appendChild(checkbox);
  taskDiv.appendChild(taskName);

  input.value = "";
}

// مدیریت حذف و ویرایش
function taskModify(event) {
  const clickedEle = event.target;

  // حذف
  if (clickedEle.classList.contains('fa-trash') || clickedEle.classList.contains('delete')) {
    const task = clickedEle.closest('li');
    if (task) task.remove();
  }

  // ویرایش
  if (clickedEle.tagName.toLowerCase() === 'span') {
    const oldText = clickedEle.innerText;

    // ساختن input
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'edit-input';
    editInput.value = oldText;

    // جایگزین کردن span با input
    clickedEle.replaceWith(editInput);
    editInput.focus();

    // ذخیره با blur
    editInput.addEventListener('blur', function () {
      const newSpan = document.createElement('span');
      newSpan.innerText = editInput.value;
      editInput.replaceWith(newSpan);
    });

    // ذخیره با Enter
    editInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        const newSpan = document.createElement('span');
        newSpan.innerText = editInput.value;
        editInput.replaceWith(newSpan);
      }
    });
  }
}

// Event listeners
form.addEventListener('submit', addTask);
tasklist.addEventListener('click', taskModify);
