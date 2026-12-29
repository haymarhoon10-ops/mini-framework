export function createElement(tag, attributes = {}, children = []) {
  if (!Array.isArray(children)) children = [children];

  return {
    tag,
    attributes,
    children
  };
}

function buildDOM(vnode) {
  if (typeof vnode === "string" || typeof vnode === "number") {
    return document.createTextNode(vnode);
  }

  if (!vnode) return document.createTextNode("");

  const element = document.createElement(vnode.tag);

  for (const key in vnode.attributes) {
    const value = vnode.attributes[key];

    if (key.startsWith("on")) {
      const eventName = key.slice(2).toLowerCase();
      element.addEventListener(eventName, value);
    } else if (key === "class") {
      element.className = value;
    } else if (key === "checked" || key === "value") {
      element[key] = value;
    } else {
      element.setAttribute(key, value);
    }
  }

  vnode.children.forEach(child => {
    element.appendChild(buildDOM(child));
  });

  return element;
}

export function render(vnode, root) {
  root.innerHTML = "";
  root.appendChild(buildDOM(vnode));
}