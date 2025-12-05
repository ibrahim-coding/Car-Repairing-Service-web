import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';


export const userApi = createApi({
reducerPath: 'userApi',
baseQuery: fetchBaseQuery({
baseUrl: 'http://localhost:3000', // your backend
}),
endpoints: (builder) => ({
register: builder.mutation({
query: (body) => ({
url: '/users/register',
method: 'POST',
body,
}),
}),
login: builder.mutation({
query: (body) => ({
url: '/users/login',
method: 'POST',
body,
}),
}),
getUser: builder.query({
query: (id) => `/users/${id}`,
}),
}),
});


export const {
useRegisterMutation,
useLoginMutation,
useGetUserQuery,
} = userApi;