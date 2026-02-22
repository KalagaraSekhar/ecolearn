import { useNavigate } from "react-router-dom";

export default function Landing(){
  const nav = useNavigate();
  return(
    <div className="center">
      <h1>🌍 Welcome to EcoLearn</h1>
      <p>Learn • Act • Save Earth</p>
      <button onClick={()=>nav("/dashboard")}>Start Learning</button>
    </div>
  )
}