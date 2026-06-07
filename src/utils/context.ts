import { createContext } from "react";
import type { SmitterContextValue, StatsType } from "./types";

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
    changeName: (name: string | null) => {console.log("change name to", name)},
    changeStats: (statsType: StatsType, sum: number) => {console.log("change stats", statsType, "by", sum)},
});