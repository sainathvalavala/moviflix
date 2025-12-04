import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const gadgetsApi = createApi({
  reducerPath: "gadgetsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://sainathvalavala.github.io/electronics_api/",
  }),
  endpoints: (builder) => ({
    getAllGadgets: builder.query({
      query: () => "gadgets.json",
    }),
  }),
});

export const { useGetAllGadgetsQuery } = gadgetsApi;
