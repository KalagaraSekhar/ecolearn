import { Link } from "react-router-dom";

export default function Navbar(){
  return(
    <nav className="nav">
      <h2>🌱 EcoLearn</h2>
      <div>
        <Link to="/dashboard">Home</Link>
        <Link to="/learn">Learn</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/progress">Progress</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  )
}