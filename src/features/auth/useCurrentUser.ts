
import { skipToken } from "@reduxjs/toolkit/query";
import { useAppSelector } from "../../app/hooks";
import { useGetMeQuery } from "../../app/api";

export function useCurrentUser() {
  const token = useAppSelector((state) => state.auth.token);
  const authUser = useAppSelector((state) => state.auth.user);

  const { data, isLoading } = useGetMeQuery(
    token && !authUser ? token : skipToken,
  );

  const user = authUser ?? data;

  return {
    token,
    user,
    isLoading,
  };
}
