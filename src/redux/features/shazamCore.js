import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

  export const shazamCoreApi = createApi({
    reducerPath:'shazamCoreApi',
    baseQuery:fetchBaseQuery({
        baseUrl:'https://shazam-core.p.rapidapi.com/v1',
        prepareHeaders:(headers)=>{
            headers.set('x-rapidapi-key','e07dee629fmshbf11d05516e7a1ap11c074jsn3e740dd31da3');
            return headers;
        },
    }),
    endpoints:(builder)=>({
        getTopCharts:builder.query({query:()=>'/charts/world'}),
    }),
  });

  export const {
    useGetTopChartsQuery,
  } = shazamCoreApi;
