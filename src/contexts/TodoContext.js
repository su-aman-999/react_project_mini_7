import { createContext, useContext } from "react";


/*
Point 1: When we pass function as argument in createContext function then we write only function don't write functionallity like fun: (arguments) => {}
*/
export const TodoContext = createContext({
  todos: [
    {
      id: 1,
      todo: "Todo message",
      complete: false,
    },
  ],

  addTodo: (todo) => {},
  updatedTodo: (id, todo) => {},
  deletedTodo: (id) => {},
  toggleComplete: (id) => {},
});

//Part 2. Here, we're creating a custom hook to providing context data 
export const useTodo = () => {
  return useContext(TodoContext);
};

//Part 3. Hrer, we're exporting TodoContext.Provider because in main component we'll not have to write "<ContextName.Provider value={}> {element} </ContextName.Provider>"
export const TodoProvider = TodoContext.Provider;
