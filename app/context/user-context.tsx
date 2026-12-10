"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { apiClient } from "../lib/api-client";

export type MuddaUserInfo = {
    username: string;
    profileImageUrl: string;
    role: "CITIZEN" | "GOVERNMENT" | "CREATOR" | "GUEST";
};

interface UserContextType {
    user: MuddaUserInfo;
    isLoading: boolean;
    logout: () => void;
}

export const GUEST_USER: MuddaUserInfo = {
    username: "GUEST",
    profileImageUrl: "https://github.com/shadcn.png",
    role: "GUEST",
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<MuddaUserInfo>(GUEST_USER);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            try {
                const data: MuddaUserInfo =
                    await apiClient.get<MuddaUserInfo>("api/v1/account/me");
                setUser(data);
            } catch (error) {
                console.error("Failed to fetch initial user", error);
            } finally {
                setIsLoading(false);
            }
        }
        // loadUser();
        setIsLoading(false);
    }, []);

    const logout = () => setUser(GUEST_USER);

    return (
        <UserContext.Provider value={{ user, isLoading, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined)
        throw new Error("useUser must be used within UserProvider");

    return context;
};
