"use client";

import { useUser } from "../hooks/use-user";
import AvatarWrapper from "./avatar-wrapper";

export default function UserAvatarWrapper({
  size,
}: {
  size?: "sm" | "lg" | "default";
}) {
  const { user, isLoading, isError } = useUser();

  if (isLoading)
    return <AvatarWrapper name="..." size={size} />;

  if (isError || !user)
    return <AvatarWrapper name="Guest" src="https://github.com/shadcn.png" size={size} />;

  const username = typeof user.username === "string" && user.username.trim() ? user.username : "UNKNOWN";
  return <AvatarWrapper name={username} size={size} />;
  // TODO: add image and roles
}
