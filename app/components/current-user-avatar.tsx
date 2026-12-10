"use client";

import { useUser } from "../context/user-context";
import AvatarWrapper from "./avatar-wrapper";

export default function CurrentUserAvatar({
    size,
}: {
    size?: "sm" | "lg" | "default";
}) {
    const { user, isLoading } = useUser();

    if (isLoading) return <AvatarWrapper name="Unknown" size={size} />;

    return (
        <AvatarWrapper
            name={user.username}
            src={user.profileImageUrl}
            size={size}
        />
    );
    // TODO: add image and roles
}
