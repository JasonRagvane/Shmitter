import Avatar from "./Avatar";
import { useContext } from "react";
import { SmitterContext } from "../utils/context";


const Stats = () => {

    const value = useContext(SmitterContext);


    return ( 
        <div className="user-stats">
        <div>
            <Avatar/>
            {value.user.name}
        </div>
        <div className="stats">
            <div>Followers: {value.stats.followers}</div>
            <div>Following: {value.stats.following}</div>
        </div>
        </div>
     );
}
 
export default Stats;