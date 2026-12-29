# Mini Framework

## Overview

This framework provides:

* Virtual element creation
* Attributes
* Event handling
* Nested elements
* State management
* Routing
* Rendering to the DOM

## Creating Elements

```js
createElement("h1", {}, "Hello");
```

Creates a heading element.

## Adding Attributes

```js
createElement("input", {
  type: "text",
  class: "input"
});
```

Adds attributes to an element.

## Creating Events

```js
createElement("button", {
  onClick: () => console.log("Clicked")
}, "Click");
```

Adds an event listener.

## Nesting Elements

```js
createElement("div", {}, [
  createElement("h1", {}, "Title"),
  createElement("p", {}, "Text")
]);
```

Creates nested elements.

## How the Framework Works

The framework creates virtual elements using `createElement()`.

The `render()` function converts virtual elements into real DOM elements and displays them on the page.

State is managed using `createStore()`. When `setState()` is called, subscribed functions are executed and the UI is re-rendered.

Routing is managed using `createRouter()`. Routes update the application state based on the current URL.

```
```
