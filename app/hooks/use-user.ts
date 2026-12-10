import useSWR from "swr";
import { apiClient } from "@/app/lib/api-client";
import { AccountInfo } from "../types/user";

/**
 * @deprecated Use 'user-context' instead
 */
export function useUser() {
  const { data, error, mutate, isLoading } = useSWR(
    "api/v1/account/me",
    () => apiClient.get<AccountInfo>("api/v1/account/me"),
    {
      revalidateOnFocus: false,
      refreshInterval: 60000, // 1 minute
    },
    );

  // const GUEST_USER: MuddaUserInfo = {
  //   username: "GUEST",
  //   profileImage: "/guest-avatar.svg",
  //   role: "GUEST",
  // };

  return {
    user: data,
    isLoading,
    isError: error,
    mutate,
  };
}
