
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { GymClass, NewGymClass, User } from "./types";
import type { RootState } from "./store";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
  tagTypes: ["Class"],
  endpoints: (builder) => ({
    // GET /classes o GET /classes?activity:contains=yoga
    getClasses: builder.query<GymClass[], string>({
      query: (activity) =>
        activity
          ? `/classes?activity:contains=${encodeURIComponent(activity)}`
          : "/classes",
      providesTags: ["Class"],
    }),

    // GET /classes/2
    getClass: builder.query<GymClass, string>({
      query: (id) => `/classes/${id}`,
      providesTags: ["Class"],
    }),

    // GET /users/1 (simula el endpoint /me)
    getMe: builder.query<User, string>({
      query: (token) => `/users/${token.replace("token-fake-", "")}`,
      transformResponse: (response: User & { password: string }) => {
        const { password: _password, ...user } = response;
        return user;
      },
    }),
    // POST /users
    register: builder.mutation<User, { email: string; password: string }>({
      query: (body) => ({
        url: "/users",
        method: "POST",
        body: { ...body, role: "member" },
      }),
    }),
    // POST /classes (solo staff)
    createClass: builder.mutation<GymClass, NewGymClass>({
      query: (newClass) => ({
        url: "/classes",
        method: "POST",
        body: newClass,
      }),
      invalidatesTags: ["Class"],
    }),

    // DELETE /classes/:id
    deleteClass: builder.mutation<GymClass, string>({
      query: (id) => ({
        url: `/classes/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Class"],
    }),
  }),
});

// Hooks generados automáticamente por RTK Query
export const {
  useGetClassesQuery,
  useGetClassQuery,
  useGetMeQuery,
  useLazyGetMeQuery,
  useRegisterMutation,
  useCreateClassMutation,
  useDeleteClassMutation,
} = api;
