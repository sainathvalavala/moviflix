import React, { useState } from "react";
import {
  useAddNewTodoMutation,
  useDeleteTodoMutation,
  useGetAllTodosQuery,
  useLazyGetAllTodosQuery,
  useUpdateTodoMutation,
} from "../../services/todoaApi";

function Todos() {
  var { isLoading, data } = useGetAllTodosQuery();
  let [addNewTdFn] = useAddNewTodoMutation();
  let [updateTodoFn] = useUpdateTodoMutation();
  let [deleteTodoFn] = useDeleteTodoMutation();
  let [getNewTodosFn] = useLazyGetAllTodosQuery();

  let [ntd, setNtd] = useState("");
  return (
    <div>
      <h1>Todos</h1>
      <input
        type="text"
        onChange={(e) => {
          setNtd(e.target.value);
        }}
      />{" "}
      <button
        onClick={() => {
          addNewTdFn({
            title: ntd,
          }),
            getNewTodosFn();
        }}
      >
        Add todo
      </button>
      <h3>{isLoading && <p>Loading...</p>}</h3>
      <h3>
        {!isLoading && (
          <ul>
            {data?.map((todo) => {
              return (
                <li style={{ margin: "5px", fontFamily: "ui-sans-serif" }}>
                  {todo.title}{" "}
                  <button
                    onClick={() => {
                      deleteTodoFn(todo.id), getNewTodosFn();
                    }}
                  >
                    Delete todo
                  </button>{" "}
                  <button
                    onClick={() => {
                      updateTodoFn({
                        id: todo.id,
                        title: prompt(""),
                      });
                      getNewTodosFn();
                    }}
                  >
                    Update
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </h3>
    </div>
  );
}

export default Todos;
