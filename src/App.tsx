import { useState } from "react";
import Navigation from "./components/Navigation.tsx";
import Body from "./components/Body.tsx";
import type { User, Stats } from "./utils/types.ts";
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

  return (
   <div className="app">
    <SmitterContext value={{user,stats,changeAvatar}}>
    <Navigation/>
    <Body/>
   </SmitterContext>
   </div>
  )
}

export default App
