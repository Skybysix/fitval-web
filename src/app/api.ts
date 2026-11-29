
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { GymClass, User } from "./types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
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
  }),
});

// Hooks generados automáticamente por RTK Query
export const {
  useGetClassesQuery,
  useGetClassQuery,
  useGetMeQuery,
  useLazyGetMeQuery,
} = api;
