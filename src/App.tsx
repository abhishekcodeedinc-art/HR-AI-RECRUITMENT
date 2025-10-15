import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Recruitment from "./Component/Recruitment";
import JoiningForm from "./Component/JoiningForm";
import LoginPage from "./Component/LoginPage";
import Dashboard from "./Component/Dashboard";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Default route - Job Seeker form */}
        <Route path="/" element={<LoginPage />} />
        {/* <Route path="/loginpage" element={<LoginPage />} />
        <Route path="/job-seeker" element={<Recruitment />} />
        <Route path="/company-form" element={<JoiningForm />} />
        <Route path="/dashboard" element={<Dashboard />} /> */}
      </Routes>
    </Router>
  );
};

export default App;
