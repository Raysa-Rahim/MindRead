# 🧠 MindRead — To-Do Web Application
Live Demo: https://mindread-beta.vercel.app/

<p align="center">
  <strong>A simple, elegant, and interactive way to organize your daily tasks.</strong>
  <br>
  Stay focused, manage your tasks, and make every day productive! ✨
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/API-DummyJSON-800021?style=for-the-badge" alt="API">
</p>

---

## 🌸 About The Project

**MindRead** is a lightweight and user-friendly To-Do web application designed to help users manage their daily activities efficiently.

The application provides a clean interface where users can add new tasks, mark tasks as completed, undo completed tasks, and delete tasks whenever necessary.

It also fetches sample tasks from an external API, demonstrating asynchronous JavaScript and API integration.

Whether you're organizing your studies, planning your day, or keeping track of personal goals, MindRead makes task management simple and convenient.

## ✨ Features

- ➕ **Add Tasks:** Easily create new tasks.
- ✅ **Complete Tasks:** Mark tasks as completed.
- ↩️ **Undo Tasks:** Restore completed tasks to pending status.
- 🗑️ **Delete Tasks:** Remove tasks you no longer need.
- 📊 **Task Counter:** Track your completed tasks in real time.
- 🌐 **API Integration:** Fetch initial tasks from the DummyJSON API.
- ⚠️ **Error Handling:** Display appropriate messages for empty inputs and API errors.
- ⏳ **Loading Message:** Show a loading indicator while fetching tasks.
- 📱 **Responsive Design:** Enjoy a clean layout across different screen sizes.

## 🎨 Design & Interface

MindRead features a minimal and elegant design with a warm pastel color palette.

| Element | Color |
|---|---|
| Background | Soft Peach `#FFE4D8` |
| Primary Color | Deep Burgundy `#800021` |
| Container | White `#FFFFFF` |
| Text | Dark Brown `#2b1d20` |

The interface focuses on simplicity, readability, and a distraction-free experience.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6+) | Application logic and interactivity |
| JavaScript Modules | Organized and reusable code |
| Fetch API | Fetching data from an external API |
| DummyJSON API | Providing sample task data |

## 📂 Project Structure

```text
MindRead/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    ├── api.js
    ├── main.js
    └── ui.js
```

### 📌 File Description

- **index.html** — Contains the main structure of the application.
- **style.css** — Handles the visual design, layout, and styling.
- **api.js** — Fetches task data from the DummyJSON API.
- **main.js** — Controls the main application logic and user interactions.
- **ui.js** — Handles task rendering, task counters, and status messages.

## 🚀 Getting Started

Follow these steps to run MindRead on your local machine.

### 1. Clone the Repository

```bash
git clone <https://github.com/Raysa-Rahim/MindRead>
```

### 2. Navigate to the Project Folder

```bash
cd MindRead
```

### 3. Run the Application

Open the project in Visual Studio Code and launch `index.html` using the **Live Server** extension.

Alternatively, use any local development server that supports JavaScript ES modules.

**Note:** An active internet connection is required to fetch the initial tasks from the API.

## 🌐 API Integration

MindRead uses the [DummyJSON Todos API](https://dummyjson.com/todos?limit=10) to retrieve sample tasks.

The application fetches the first 10 todos and displays their titles and completion statuses.

**API Endpoint:**
```text
https://dummyjson.com/todos?limit=10
```

The Fetch API and asynchronous JavaScript (`async/await`) are used to retrieve and process the data.

## ⚙️ How It Works

1. When the application starts, it displays a loading message.
2. It fetches sample tasks from the external API.
3. Retrieved tasks are displayed on the interface.
4. Users can add their own tasks.
5. Tasks can be marked as completed or restored using the Undo button.
6. Users can delete unwanted tasks.
7. The task counter updates automatically whenever the task list changes.

**Note:** Task changes are maintained in the application's runtime memory. They are not permanently saved, so refreshing the page resets user-added changes and reloads the initial API tasks.

## 💡 Future Improvements

Some features that could make MindRead even better:

- [ ] Save tasks using Local Storage.
- [ ] Add task editing functionality.
- [ ] Add task deadlines and reminders.
- [ ] Implement task categories and priorities.
- [ ] Add dark mode.
- [ ] Add search and filtering options.

---

## 💖 Developer

**Developed with love by Raysa Rahim.**

<p align="center">
  <strong>MindRead — Organize your thoughts. Simplify your day.</strong>
  <br><br>
  ⭐ If you like this project, consider giving it a star!
</p>
