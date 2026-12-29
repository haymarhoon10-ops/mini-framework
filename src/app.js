import { createElement, render } from "./framework.js";
import { createStore, createRouter } from "./store.js";

const appRoot = document.getElementById("app");

const todoStore = createStore({
  todos: [],
  filter: "all"
});

const appRouter = createRouter({
  "/": () => todoStore.setState({ filter: "all" }),
  "/active": () => todoStore.setState({ filter: "active" }),
  "/completed": () => todoStore.setState({ filter: "completed" })
});

function addTodoItem(text) {
  const currentState = todoStore.getState();

  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };

  todoStore.setState({
    todos: [...currentState.todos, newTodo]
  });
}

function toggleTodoItem(id) {
  const currentState = todoStore.getState();

  todoStore.setState({
    todos: currentState.todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  });
}

function deleteTodoItem(id) {
  const currentState = todoStore.getState();

  todoStore.setState({
    todos: currentState.todos.filter(todo => todo.id !== id)
  });
}

function editTodoItem(id, newText) {
  const currentState = todoStore.getState();

  todoStore.setState({
    todos: currentState.todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    )
  });
}

function TodoApp() {
  const state = todoStore.getState();

  const visibleTodos = state.todos.filter(todo => {
    if (state.filter === "active") return !todo.completed;
    if (state.filter === "completed") return todo.completed;
    return true;
  });

  const remainingTodos = state.todos.filter(todo => !todo.completed);

  return createElement("section", { class: "todoapp" }, [
    createElement("h1", {}, "todos"),

    createElement("header", { class: "header" }, [
      createElement("input", {
        class: "new-todo",
        type: "text",
        placeholder: "What needs to be done?",

        onKeydown: (event) => {
          if (event.key === "Enter") {
            const inputValue = event.target.value.trim();

            if (inputValue) {
              addTodoItem(inputValue);
              event.target.value = "";
            }
          }
        }
      })
    ]),

    createElement("section", { class: "main" }, [
      createElement("ul", { class: "todo-list" },
        visibleTodos.map(todo =>
          createElement("li", { class: todo.completed ? "completed" : "" }, [
            createElement("div", { class: "view" }, [
              createElement("input", {
                class: "toggle",
                type: "checkbox",
                checked: todo.completed,
                onChange: () => toggleTodoItem(todo.id)
              }),

              createElement("label", {
                ondblclick: (event) => {
                  const input = document.createElement("input");
                  input.value = todo.text;

                  input.onkeydown = (e) => {
                    if (e.key === "Enter") {
                      const value = input.value.trim();
                      if (value) editTodoItem(todo.id, value);
                    }
                  };

                  input.onblur = () => {
                    const value = input.value.trim();
                    if (value) editTodoItem(todo.id, value);
                  };

                  event.target.replaceWith(input);
                  input.focus();
                }
              }, todo.text),

              createElement("button", {
                class: "destroy",
                onClick: () => deleteTodoItem(todo.id)
              }, "×")
            ])
          ])
        )
      )
    ]),

    createElement("footer", { class: "footer" }, [
      createElement("span", { class: "todo-count" }, [
        createElement("strong", {}, remainingTodos.length),
        " items left"
      ]),

      createElement("ul", { class: "filters" }, [
        createElement("li", {}, createElement("button", {
          onClick: () => appRouter.goTo("/")
        }, "All")),

        createElement("li", {}, createElement("button", {
          onClick: () => appRouter.goTo("/active")
        }, "Active")),

        createElement("li", {}, createElement("button", {
          onClick: () => appRouter.goTo("/completed")
        }, "Completed"))
      ]),

      createElement("button", {
        class: "clear-completed",
        onClick: () => {
          const state = todoStore.getState();

          todoStore.setState({
            todos: state.todos.filter(todo => !todo.completed)
          });
        }
      }, "Clear completed")
    ])
  ]);
}

function renderApp() {
  render(TodoApp(), appRoot);
}

export function startApp() {
  todoStore.subscribe(renderApp);
  appRouter.start();
  renderApp();
}