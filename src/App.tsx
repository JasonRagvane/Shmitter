import { useState } from "react";
import Navigation from "./components/Navigation.tsx";
import Body from "./components/Body.tsx";
import type { User, Stats, StatsType } from "./utils/types.ts";
import {SmitterContext} from "./utils/context.ts";
import './App.css'

function App() {
 const [user, setUser] = useState<User>({
  name: "Robot",
  avatar: "https://gravatar.com/avatar/000?d=robohash",
 });

 const [stats, setStats] = useState<Stats>({
  followers: 100,
  following: 100,
 });

 const changeAvatar = (url: string | null) =>{
  //  setUser({...user, avatar: url || user.avatar})
  setUser((prevUser) => ({...prevUser, avatar: url || prevUser.avatar}))
 }

 const changeName = (name: string | null) => {
  setUser((prevState) => ({...prevState, name: name || prevState.name}));
 };

 const changeStats = (statsType: StatsType, sum: number) => {
  const res:number = stats[statsType] + sum;
  setStats((prevState) => ({...prevState, [statsType]: res < 0 ? 0 : res}));
 }

  return (
   <div className="app">
    <SmitterContext value={{user,stats,changeAvatar,changeName,changeStats}}>
    <Navigation/>
    <Body/>
   </SmitterContext>
   </div>
  )
}

export default App
