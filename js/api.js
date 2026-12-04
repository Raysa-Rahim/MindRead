
const API_URL = "https://dummyjson.com/todos?limit=10";
export async function fetchTasks() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }
  const data = await response.json();
  return data.todos.map((item) => ({
    id: item.id,
    title: item.todo,
    completed: item.completed,
  }));
}