// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Define a service using a base URL and expected endpoints
export const todosApi = createApi({
  reducerPath: "todosApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000/todos" }),
  endpoints: (builder) => ({
    getAllTodos: builder.query({
      query: () => `/`,
    }),
    addNewTodo: builder.mutation({
      query: (ntd) => ({
        url: `/`,
        method: "POST",
        body: ntd,
      }),
    }),
    deleteTodo: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
    }),
    updateTodo: builder.mutation({
      query: (todo) => ({
        url: `/${todo.id}`,
        method: "PUT",
        body: {title:todo.title},
      }),
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const {
  useGetAllTodosQuery,
  useAddNewTodoMutation,
  useLazyGetAllTodosQuery,
  useDeleteTodoMutation,
  useUpdateTodoMutation
} = todosApi;
