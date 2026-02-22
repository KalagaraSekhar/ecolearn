import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Lesson from "./pages/Lesson";
import Projects from "./pages/Projects";
import Progress from "./pages/Progress";
import Resources from "./pages/Resources";
import AdminPanel from "./pages/AdminPanel";

function Layout({children}){
  return(
    <>
      <Navbar/>
      <div className="container">{children}</div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Layout><Dashboard/></Layout>} />
        <Route path="/learn" element={<Layout><Lesson/></Layout>} />
        <Route path="/projects" element={<Layout><Projects/></Layout>} />
        <Route path="/progress" element={<Layout><Progress/></Layout>} />
        <Route path="/resources" element={<Layout><Resources/></Layout>} />
        <Route path="/admin" element={<Layout><AdminPanel/></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}
