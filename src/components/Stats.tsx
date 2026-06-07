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
            <div
            onClick={() => value.changeStats("followers", 1)}
            onContextMenu={(e) => {
                e.preventDefault();
                value.changeStats("followers", -1);
            }}
            >Followers: {value.stats.followers}</div>
            <div
            onClick={() => value.changeStats("following", 1)}
            onContextMenu={(e) => {
                e.preventDefault();
                value.changeStats("following", -1);
            }}
            >Following: {value.stats.following}</div>
        </div>
        </div>
     );
}
 
export default Stats;