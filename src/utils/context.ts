import { createContext } from "react";
import type { SmitterContextValue } from "./types";

export const SmitterContext = createContext<SmitterContextValue>({
    user: {
        name: "user",
        avatar: "url",
    },
    stats: {
        followers: 0,
        following: 0,
    },
    changeAvatar: (url: string | null) => {console.log("change avatar to", url)},

});