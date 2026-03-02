import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../lib/axiosBaseQuery";
import type { Task, User } from "../types";

type LoginResponse = {
  id: number;
  username: string;
  token: string;
  firstName?: string;
  lastName?: string;
};

type RegisterResponse = {
  id: number;
  username: string;
  firstName?: string;
  lastName?: string;
};

type TodosResponse = {
  todos: Array<{ id: number; todo: string; completed: boolean; userId: number }>;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery({ baseUrl: "https://dummyjson.com" }),
  tagTypes: ["Task"],
  keepUnusedDataFor: 300,
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, { username: string; password: string }>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        data: {
          ...credentials,
          expiresInMins: 60
        }
      })
    }),
    register: builder.mutation<RegisterResponse, { username: string; firstName: string; lastName: string }>(
      {
        query: (payload) => ({
          url: "/users/add",
          method: "POST",
          data: payload
        })
      }
    ),
    getMe: builder.query<User, void>({
      query: () => ({
        url: "/auth/me",
        method: "GET"
      })
    }),
    getTasks: builder.query<Task[], number>({
      query: (userId) => ({
        url: `/todos/user/${userId}`,
        method: "GET"
      }),
      transformResponse: (response: TodosResponse) =>
        response.todos.map((todo) => ({
          id: todo.id,
          title: todo.todo,
          completed: todo.completed,
          userId: todo.userId
        })),
      providesTags: (result) =>
        result
          ? [
              ...result.map((task) => ({ type: "Task" as const, id: task.id })),
              { type: "Task" as const, id: "LIST" }
            ]
          : [{ type: "Task" as const, id: "LIST" }]
    }),
    addTask: builder.mutation<Task, { title: string; userId: number }>({
      query: ({ title, userId }) => ({
        url: "/todos/add",
        method: "POST",
        data: { todo: title, completed: false, userId }
      }),
      transformResponse: (todo: { id: number; todo: string; completed: boolean; userId: number }) => ({
        id: todo.id,
        title: todo.todo,
        completed: todo.completed,
        userId: todo.userId
      }),
      invalidatesTags: [{ type: "Task", id: "LIST" }]
    }),
    updateTask: builder.mutation<Task, { id: number; title?: string; completed?: boolean }>({
      query: ({ id, title, completed }) => ({
        url: `/todos/${id}`,
        method: "PUT",
        data: { todo: title, completed }
      }),
      transformResponse: (todo: { id: number; todo: string; completed: boolean; userId: number }) => ({
        id: todo.id,
        title: todo.todo,
        completed: todo.completed,
        userId: todo.userId
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "Task", id: arg.id },
        { type: "Task", id: "LIST" }
      ]
    }),
    deleteTask: builder.mutation<{ id: number }, number>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: "DELETE"
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Task", id },
        { type: "Task", id: "LIST" }
      ]
    })
  })
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetMeQuery,
  useGetTasksQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation
} = api;
