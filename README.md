## React Custom Hooks

React custom hooks are reusable JavaScript functions that allow you to abstract and share stateful logic across different components, without duplicating code. They are a convention that naturally follows from the design of Hooks, not a special React feature.

## Key Characteristics

- ### Naming Convention:
  A custom hook's name must always start with the prefix use (e.g., useFetch, useOnlineStatus). This convention allows React to enforce the Rules of Hooks and enables tooling to check for violations automatically.
- ### Internal Logic:
  They are regular JavaScript functions that internally call one or more built-in React Hooks, such as useState, useEffect, useContext, or even other custom hooks.
- ### Isolation of State:
  Each time you use a custom hook in a component, all state and effects inside it are fully isolated and independent from every other call to that same hook. Custom hooks share the logic, not the state itself.
- ### Return Values:
  Unlike components, custom hooks do not return JSX (HTML elements). Instead, they return any JavaScript value, array, or function that the consuming component needs, such as data, a loading state, or an update function.

## When to Use Custom Hooks

You should create a custom hook when you find yourself repeating the same logic or combining multiple built-in hooks in several components:

- ### Data Fetching:
  Encapsulating API call logic, including loading and error states (useFetch).
- ### Form Handling:
  Managing form input values, change handlers, and validation logic (useFormInput).
- ### Handling Side Effects:
  Managing event listeners, subscriptions, or interacting with browser APIs (e.g., tracking window size, online status, or mouse position).
- ### Complex State Management:
  For logic involving multiple related state changes, sometimes managed with useReducer.
