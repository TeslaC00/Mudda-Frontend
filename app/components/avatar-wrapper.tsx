import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

export interface UserAvatarProps {
    src?: string | null; // User Avatar Image Src
    name?: string | null; // User name
    size?: "sm" | "lg" | "default";
}

const sizeMap = { sm: 64, default: 80, lg: 96 };
//TODO: fallback src,name cause this can be called by comments, issue-card-header
export default function AvatarWrapper({
    src,
    name,
    size = "default",
}: UserAvatarProps) {
    const safeName = name?.trim() || "Unknown";
    const initials = safeName
        .split(" ")
        .map((s) => s[0])
        .join("")
        .toUpperCase();

    const imageSize = sizeMap[size];

    console.log(`Name: ${name}, Initials: ${initials}`);


    if (!src) {
        return (
            <Avatar
                size={size}
                className="border-background shadow-sm relative"
            >
                <AvatarFallback className="text-sm font-medium text-primary-foreground bg-primary">
                    {initials}
                </AvatarFallback>
            </Avatar>
        );
    }

    return (
        <Avatar size={size} className="border-background shadow-sm relative">
            <AvatarImage asChild />
            <Image
                src={src}
                alt="User profile image"
                width={imageSize}
                height={imageSize}
                className="aspect-square object-cover"
            />
        </Avatar>
    );
}
