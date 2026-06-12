import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_API_URL || '/api';

const baseQuery = fetchBaseQuery({
  baseUrl,
  prepareHeaders: (headers, { getState }) => {
    const user = getState().auth.user;
    if (user && user.token) {
      headers.set('Authorization', `Bearer ${user.token}`);
    }
    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Perfume', 'User', 'Favorites'],
  endpoints: (builder) => ({
    // ---- Autentifikimi ----
    login: builder.mutation({
      query: (data) => ({ url: '/auth/login', method: 'POST', body: data }),
    }),
    register: builder.mutation({
      query: (data) => ({ url: '/auth/register', method: 'POST', body: data }),
    }),
    getProfile: builder.query({
      query: () => '/auth/profile',
      providesTags: ['User'],
    }),

    // ---- Parfumet (CRUD) ----
    getPerfumes: builder.query({
      query: (params = {}) => {
        const q = new URLSearchParams(params).toString();
        return `/perfumes${q ? `?${q}` : ''}`;
      },
      providesTags: ['Perfume'],
    }),
    getPerfume: builder.query({
      query: (id) => `/perfumes/${id}`,
      providesTags: (r, e, id) => [{ type: 'Perfume', id }],
    }),
    createPerfume: builder.mutation({
      query: (data) => ({ url: '/perfumes', method: 'POST', body: data }),
      invalidatesTags: ['Perfume'],
    }),
    updatePerfume: builder.mutation({
      query: ({ id, ...data }) => ({ url: `/perfumes/${id}`, method: 'PUT', body: data }),
      invalidatesTags: ['Perfume'],
    }),
    deletePerfume: builder.mutation({
      query: (id) => ({ url: `/perfumes/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Perfume'],
    }),
    addReview: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/perfumes/${id}/reviews`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (r, e, { id }) => [{ type: 'Perfume', id }],
    }),

    // ---- Të preferuarat ----
    getFavorites: builder.query({
      query: () => '/auth/favorites',
      providesTags: ['Favorites'],
    }),
    toggleFavorite: builder.mutation({
      query: (id) => ({ url: `/auth/favorites/${id}`, method: 'POST' }),
      invalidatesTags: ['Favorites'],
    }),

    // ---- Rekomandimet inteligjente ----
    getRecommendations: builder.mutation({
      query: (data) => ({ url: '/recommendations', method: 'POST', body: data }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetProfileQuery,
  useGetPerfumesQuery,
  useGetPerfumeQuery,
  useCreatePerfumeMutation,
  useUpdatePerfumeMutation,
  useDeletePerfumeMutation,
  useAddReviewMutation,
  useGetFavoritesQuery,
  useToggleFavoriteMutation,
  useGetRecommendationsMutation,
} = apiSlice;
