import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import axios, { AxiosError, AxiosRequestConfig } from "axios";

type AxiosQueryArgs = {
  url: string;
  method?: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
};

export const axiosBaseQuery =
  ({ baseUrl }: { baseUrl: string }): BaseQueryFn<AxiosQueryArgs, unknown, unknown> =>
  async ({ url, method = "GET", data, params }, { getState }) => {
    try {
      const state = getState() as { auth?: { token?: string } };
      const token = state.auth?.token;
      const result = await axios({
        url: `${baseUrl}${url}`,
        method,
        data,
        params,
        headers: token ? { Authorization: `Bearer ${token}` } : undefined
      });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError;
      return {
        error: {
          status: err.response?.status ?? "FETCH_ERROR",
          data: err.response?.data ?? err.message
        }
      };
    }
  };
