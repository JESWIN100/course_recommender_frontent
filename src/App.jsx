import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./features/auth/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./features/admin/AdminLayout";
import AdminDashboard from "./features/admin/AdminDashboard";
import QuestionManager from "./features/admin/QuestionManager";
import CourseAnalytics from "./features/admin/CourseAnalytics";
import StudentList from "./features/admin/StudentList";
import StudentLayout from "./features/student/StudentLayout";
import StudentDashboard from "./features/student/StudentDashboard";
import QuestionnaireInstructions from "./features/student/QuestionnaireInstruction";
import Questionnaire from "./features/student/Questionnaire";
import ResultPage from "./features/student/ResultPage";
import CourseDetails from "./features/student/CourseDetails";
import MernStack from "./components/courses/MernStack";
import FlutterRoadmap from "./components/courses/Flutter";
import DataScienceRoadmap from "./components/courses/DataScience";
import CybersecurityRoadmap from "./components/courses/Cybersecurity";
import PythonFullStack from "./components/courses/PythonFullStack";
import UiUxRoadmap from "./components/courses/UIUXDesign";
import Devops from "./components/courses/Devops";
import Compiler from "./features/student/CodeCompiler";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />


<Route path="/course/mern" element={<MernStack />} />/
<Route path="/course/flutter" element={<FlutterRoadmap/>} />
<Route path="/course/data-science" element={<DataScienceRoadmap />} />
<Route path="/course/cyber-security" element={<CybersecurityRoadmap />} />
<Route path="/course/python" element={<PythonFullStack />} />
<Route path="/course/ui-ux" element={<UiUxRoadmap />} />
<Route path="/course/devops" element={<Devops />} />
{/* <Route path="/about" element={<AboutPage />} />
<Route path="/student-caeers" element={<CareersPage />} /> */}






      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="questions" element={<QuestionManager />} />
        <Route path="analytics" element={<CourseAnalytics />} />
        <Route path="students"  element={<StudentList />} />
      </Route>

      <Route path="/student" element={<ProtectedRoute role="student"><StudentLayout /></ProtectedRoute>}>
        <Route index element={<StudentDashboard />} />
        <Route path="questionnaire-instructions" element={<QuestionnaireInstructions />} />
        <Route path="questionnaire" element={<Questionnaire />} />
        <Route path="result"     element={<ResultPage />} />
        <Route path="courses"   element={<CourseDetails />} />
        <Route path="complier" element={<Compiler />} />
      </Route>

      <Route path="*" element={<div className="text-center mt-20 text-white">404 | Page Not Found</div>} />
    </Routes>
  );
}
