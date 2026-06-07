import { useContext } from "react";
import { SmitterContext } from "../utils/context";

interface AvatarProps {
    size?: string;
}

const Avatar = ({size}: AvatarProps) => {

    const {user, changeAvatar, changeName} = useContext(SmitterContext);

    return ( 
        <img
         onClick={() => {
            const newUrl = prompt("Enter new avatar URL");
            changeAvatar(newUrl);
         }}

         onContextMenu={(e) => {
            e.preventDefault();
            const newName = prompt("Enter new Name");
            changeName(newName);
         }}
         className={`user-avatar ${size ?? ''}`}
         src={user.avatar}
         alt={user.name}/>
     );
}
 
export default Avatar;