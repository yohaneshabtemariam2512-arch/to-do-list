let todoList = JSON.parse(localStorage.getItem("todoList")) || [
  {
    name: "Make dinner",
    date: "12/09/2025",
    time: "6:00 PM",
  },
  {
    name: "play football",
    date: "12/09/2025",
    time: "3:00 PM",
  },
];

saveToStorage();
function saveToStorage() {
  localStorage.setItem("todoList", JSON.stringify(todoList));
}

// Function to convert 24-hour format to 12-hour format with AM/PM
function formatToAMPM(time24) {
  if (!time24) return "";

  // If it's already in AM/PM format, return as is
  if (time24.includes("AM") || time24.includes("PM")) {
    return time24;
  }

  const [hours, minutes] = time24.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const hours12 = hours % 12 || 12; // Convert 0 to 12 for 12 AM

  return `${hours12}:${minutes.toString().padStart(2, "0")} ${period}`;
}

// Function to convert 12-hour format to 24-hour format for storage
function formatTo24Hour(time12) {
  if (!time12) return "";

  // If it's already in 24-hour format (no AM/PM), return as is
  if (!time12.includes("AM") && !time12.includes("PM")) {
    return time12;
  }

  const [timePart, period] = time12.split(" ");
  let [hours, minutes] = timePart.split(":").map(Number);

  if (period === "PM" && hours < 12) {
    hours += 12;
  } else if (period === "AM" && hours === 12) {
    hours = 0;
  }

  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
}

renderTodoList();

function renderTodoList() {
  let todoListHTML = "";
  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    let { name, date, time } = todoObject;

    // Display time in AM/PM format
    const displayTime = formatToAMPM(time);

    const html = `
            <div class="name">${name}</div>
            <div class="date">${date}</div>
            <div class="time">${displayTime}</div>
            <button class="delete-button" onclick="
              todoList.splice(${i}, 1)
              renderTodoList();
            ">Delete</button>
             
         `;
    todoListHTML += html;
  }
  document.querySelector(".js-result").innerHTML = todoListHTML;
  saveToStorage();
}

function addTodoName() {
  const inputElement = document.querySelector(".js-input-name");
  const name = inputElement.value;

  const dueInputElement = document.querySelector(".js-date-input");
  const date = dueInputElement.value;

  // Get time input and convert to 24-hour format for consistent storage
  const timeInputElement = document.querySelector(".js-time-input");
  let time = timeInputElement.value;

  // Convert input time to 24-hour format for storage
  time = formatTo24Hour(time);

  todoList.push({
    name,
    date,
    time, // Store in 24-hour format
  });

  inputElement.value = "";
  dueInputElement.value = "";
  timeInputElement.value = "";
  renderTodoList();
  saveToStorage();
}
