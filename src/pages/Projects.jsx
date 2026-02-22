import { useContext } from "react";
import { UserContext } from "../UserContext";

export default function Projects(){
  const {unlockBadge}=useContext(UserContext);

  return(
    <div>
      <h2>Eco Projects</h2>

      <div className="card">
        <h3>Plant a Tree 🌳</h3>
        <button onClick={()=>unlockBadge("Tree Planter")}>
          Submit Project
        </button>
      </div>
    </div>
  )
}