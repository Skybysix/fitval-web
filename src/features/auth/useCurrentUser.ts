import { skipToken } from "@reduxjs/toolkit/query";
import { useAppSelector } from "../../app/hooks";
import { useGetMeQuery } from "../../app/api";

export function useCurrentUser() {
  const token = useAppSelector((state) => state.auth.token);

  const { data, isLoading } = useGetMeQuery(token ?? skipToken);

  const user = token ? data : undefined;

  return {
    token,
    user,
    isLoading,
  };
}