import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import {
    Route,
    BrowserRouter as Router,
    Routes,
    useNavigate,
} from "react-router-dom";
import { HashLoader, SyncLoader } from "react-spinners";
import Academicanalysis from "./components/Academicanalysis";
import Academicform from "./components/academicform";
import AcademicTable from "./components/AcademicTable";
import AcceptMajorProject from "./components/AcceptMajorProject";
import AcceptMinorProject from "./components/AcceptMinorProject";
import AcceptStudents from "./components/AcceptStudents";
import AddBacklog from "./components/AddBacklog";
import AddProfessor from "./components/AddProfessor";
import AddWorkExperience from "./components/AddWorkExperience";
import AdminAcademicRecords from "./components/AdminAcademicRecords";
import AdminAddCompanies from "./components/AdminAddCompanies";
import AdminApplicationDetails from "./components/AdminApplicationDetails";
import AdminApplications from "./components/AdminApplications";
import AdminBugTrackerDetails from "./components/AdminBugTrackerDetails";
import AdminBugTrackerSummary from "./components/AdminBugTrackerSummary";
import AdminDashboard from "./components/AdminDashboard";
import ProfessorTable from "./components/AdminProfessorsTable";
import AdminRoomRequests from "./components/AdminRoomRequests";
import AdminUserImport from "./components/AdminUserImport";
import Alumni from "./components/Alumni";
import Awardform from "./components/award-form";
import AwardTable from "./components/AwardTable";
import BacklogTable from "./components/Backlogtable";
import BookedRooms from "./components/BookedRooms";
import ClassroomBookingCalendar from "./components/ClassroomBookingCalendar";
import ClassroomForm from "./components/ClassroomForm";
import UserCompanyAssignmentForm from "./components/UserCompanyAssignmentForm";
import Dashboard from "./components/Dashboard";
import ExamForm from "./components/ExamForm";
import ExamTable from "./components/examtable";
import FacultyAutoLogin from "./components/FacultyAutoLogin";
import FacultyForgotPassword from "./components/FacultyForgotPassword";
import Features from "./components/Features";
import ForgotPassword from "./components/forgot-password";
import Header from "./components/Header";
import HeaderAdmin from "./components/HeaderAdmin";
import HeaderFaculty from "./components/HeaderFaculty";
import HigherEduTable from "./components/higher-eduTable";
import HigherEducation from "./components/HigherEducation";
import IncreaseLimit from "./components/IncreaseLimit";
import InternshipForm from "./components/InternshipForm";
import Internshiptable from "./components/internshiptable";
import InterviewForm from "./components/Interview-Form";
import InterviewExperiences from "./components/InterviewExperiences";
import LandingPage from "./components/LandingPage";
import Layout from "./components/Layout";
import Login from "./components/Login";
import Loginadmin from "./components/Loginadmin";
import LoginFaculty from "./components/LoginFaculty";
import GroupManagement from "./components/GroupManagement";
import MajorGroupManagement from "./components/MajorGroupManagement";
import MajorProject from "./components/MajorProject";
import MajorProjectTable from "./components/MajorProjectTable";
import ReassignMajorMentor from "./components/ReassignMajorMentor";
import MasterAdminDashboard from "./components/MasterAdminDashboard";
import RemoveStudentRecord from "./components/RemoveStudentRecord";
import UnfreezeMarks from "./components/UnfreezeMarks";
import AdminCourseDocsUpload from "./components/AdminCourseDocsUpload";
import FacultyCourseDocumentView from "./components/FacultyCourseDocumentView";
import AdminBackPaperAllotment from "./components/AdminBackPaperAllotment";
import AdminBulkAllotment from "./components/AdminBulkAllotment";
import AdminApplicationStatus from "./components/AdminApplicationStatus";
import AdminPlatformSummary from "./components/AdminPlatformSummary";
import AdminBatches from "./components/AdminBatches";
import AdminEditAllotment from "./components/AdminEditAllotment";
import FacultyAllottedStudents from "./components/FacultyAllottedStudents";
import FacultyDashboard from "./components/FacultyDashboard";
import MinorGroupManagement from "./components/MinorGroupManagement";
import MinorProject from "./components/MinorProject";
import MinorProjectTable from "./components/MinorProjectTable";
import PEAdminTable from "./components/PE-admin-table";
import PECourseForm from "./components/PECourseForm";
import PeCoursesTable from "./components/PEtable";
import Placement from "./components/Placement";
import PlacementTable from "./components/Placement-Table";
import PlacementOne from "./components/PlacementOne";
import PlacementThree from "./components/PlacementThree";
import PlacementTwo from "./components/PlacementTwo";
import ProjectTable from "./components/project-table";
import ProjectForm from "./components/ProjectForm";
import Review from "./components/Review";
import RoomStatus from "./components/RoomStatus";
import ScrollToTop from "./components/ScrollToTop";
import ShowAllAlumni from "./components/ShowAllAlumni";
import ShowWorkExperience from "./components/ShowWorkExperience";
import Sidebar from "./components/Sidebar";
import SidebarAdmin from "./components/SideBarAdmin";
import SidebarFaculty from "./components/SideBarFaculty";
import Signup from "./components/signup";
import Signupadmin from "./components/Signupadmin";
import StudentApplyProject from "./components/StudentApplyProject";
import StudentAwardTable from "./components/StudentAwardTable";
import StudentProjectDashboard from "./components/StudentProjectDashboard";
import StudentTable from "./components/StudentTable";
import StudentViewProfProjectDetails from "./components/StudentViewProfProjectDetails";
import UserBugReporter from "./components/UserBugReporter";
import Userform from "./components/userform";
import VerifyUsers from "./components/VerifyUsers";
import ViewProfProjectDetails from "./components/ViewProfProjectDetails";
import Research from "./components/Research";
import Project1Apply from "./components/Project1Apply";
import Project1GroupManagement from "./components/Project1GroupManagement";
import Project1Table from "./components/Project1Table";
import AcceptProject1 from "./components/AcceptProject1";
import AdminGroupRemovalRequests from "./components/AdminGroupRemovalRequests";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/public-user" element={<Dashboard />} />
        <Route path="/log" element={<Login />} />
        <Route path="/features" element={<Features />} />
        <Route
          path="interview-experiences"
          element={<InterviewExperiences />}
        />
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route
          path="/db"
          element={
            <ProtectUser>
              <Layout sidebar={Sidebar} header={Header} />
            </ProtectUser>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="alumni" element={<Alumni />} />
           
          <Route path="student-projects-dashboard" element={< StudentProjectDashboard />} />
          <Route path="student-prof-project/:id" element={< StudentViewProfProjectDetails />} />
          <Route path="student-apply-project/:id" element={< StudentApplyProject />} />
          <Route path="academic-table" element={<AcademicTable />} />
          <Route path="backlogs" element={<AddBacklog />} />
          <Route path="PE-form" element={<PECourseForm />} />
          <Route path="PE-table" element={<PeCoursesTable />} />


          <Route path="award-form" element={<Awardform />} />
          <Route path="exam-form" element={<ExamForm />} />
          <Route path="higher-education" element={<HigherEducation />} />
          <Route path="placement" element={<Placement />}>
            <Route path="placement-one" element={<PlacementOne />} />
            <Route path="placement-two" element={<PlacementTwo />} />
            <Route path="placement-three" element={<PlacementThree />} />
          </Route>
          <Route path="project-form" element={<ProjectForm />} />
          <Route path="internship-form" element={<InternshipForm />} />
          <Route path="interview" element={<InterviewForm />} />
          <Route path="classroom-form" element={<ClassroomForm />} />
          <Route path="apply-summer" element={<Research />} />
          <Route path="apply-project1" element={<Project1Apply />} />
          <Route path="apply-minor" element={<MinorProject />} />
          <Route path="apply-major" element={<MajorProject />} />
          <Route path="userform" element={<Userform />} />
          <Route path="add-work-experience" element={<AddWorkExperience />} />
          <Route path="show-work-experience" element={<ShowWorkExperience />} />
          <Route path="academic-form" element={<Academicform />} />
          <Route path="manage-group" element={<GroupManagement />} />
          <Route path="manage-minor-group" element={<MinorGroupManagement />} />
          <Route path="manage-major-group" element={<MajorGroupManagement />} />
          <Route path="project1-group" element={<Project1GroupManagement />} />
          <Route path="room-status" element={<RoomStatus />} />
          <Route path="booked-rooms" element={<BookedRooms />} />
          <Route path="major-project" element={<MajorProject />} />
          <Route path="report-bug" element={<UserBugReporter />} />
          <Route
            path="booking-calendar"
            element={<ClassroomBookingCalendar />}
          />
          <Route path="assign-company" element={<UserCompanyAssignmentForm />} />
        </Route>

        <Route
          path="/admin-db"
          element={
            <ProtectAdmin>
              <Layout sidebar={SidebarAdmin} header={HeaderAdmin} />
            </ProtectAdmin>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="student-table" element={<StudentTable />} />
          <Route path="verify-users" element={<VerifyUsers />} />
          <Route path="user-onboarding" element={<AdminUserImport />} />
          <Route path="show-all-alumni" element={<ShowAllAlumni />} />
          <Route
            path="admin-academic-form"
            element={<AdminAcademicRecords />}
          />
          <Route path="PE-admin-table" element={<PEAdminTable />} />
          <Route path="professors-table" element={<ProfessorTable />} />
          <Route path="award-table" element={<AwardTable />} />
          <Route path="exam-table" element={<ExamTable />} />
          <Route path="higher-education-table" element={<HigherEduTable />} />
          <Route path="placement-table" element={<PlacementTable />} />
          <Route path="project-form-table" element={<ProjectTable />} />
          <Route path="internship-form-table" element={<InternshipForm />} />
          <Route path="internship-table" element={<Internshiptable />} />
          <Route path="minor-project-table" element={<MinorProjectTable />} />
          <Route path="major-project-table" element={<MajorProjectTable />} />
          <Route path="project1-table" element={<Project1Table />} />
          <Route path="reassign-major-mentor" element={<ReassignMajorMentor />} />
          <Route path="admin-room-request" element={<AdminRoomRequests />} />
          <Route path="companies-table" element={<AdminAddCompanies />} />
          <Route path="add-prof" element={<AddProfessor />} />
          <Route path="review" element={<Review />} />
          <Route path="student-award-table" element={<StudentAwardTable />} />
          <Route path="backlogs-table" element={<BacklogTable />} />
          <Route path="PE-table" element={<PeCoursesTable />} />
          <Route path="increase-limit" element={<IncreaseLimit />} />
          <Route path="bug-tracker" element={<AdminBugTrackerSummary />} />
          <Route path="bug-tracker/:bugId" element={<AdminBugTrackerDetails />} />
          <Route path="academicanalysis" element ={<Academicanalysis />} />
          <Route path="manage-admins" element={<MasterAdminDashboard />} />
          <Route path="remove-student" element={<RemoveStudentRecord />} />
          <Route path="unfreeze-marks" element={<UnfreezeMarks />} />
          <Route path="upload-course-docs" element={<AdminCourseDocsUpload />} />
          <Route path="back-paper-allotment" element={<AdminBackPaperAllotment />} />
          <Route path="edit-allotment" element={<AdminEditAllotment />} />
          <Route path="bulk-allotment" element={<AdminBulkAllotment />} />
          <Route path="application-status" element={<AdminApplicationStatus />} />
          <Route path="platform-summary" element={<AdminPlatformSummary />} />
          <Route path="batches" element={<AdminBatches />} />
          <Route path="group-removal-requests" element={<AdminGroupRemovalRequests />} />
        </Route>

        <Route
          path="/faculty-db"
          element={
            <ProtectFaculty>
              <Layout sidebar={SidebarFaculty} header={HeaderFaculty} />
            </ProtectFaculty>
          }
        >
          <Route index element={<FacultyDashboard />} />
          <Route path="accept-students" element={<AcceptStudents />} />
          <Route path="accept-project1" element={<AcceptProject1 />} />
          <Route path="accept-minor-project" element={<AcceptMinorProject />} />
          <Route path="accept-major-project" element={<AcceptMajorProject />} />
          <Route path="course-document" element={<FacultyCourseDocumentView />} />
          <Route path="additional-students" element={<FacultyAllottedStudents />} />
          {/* Earlier name of the same page */}
          <Route path="allotted-students" element={<FacultyAllottedStudents />} />
          <Route path="major-project" element={<MajorProject />} />
          <Route path="minor-project" element={<MajorProject />} />
          <Route path="adhoc-projects-dashboard" element={<AdminDashboard />} />
          <Route path="adhoc-project/:id" element={<ViewProfProjectDetails />} />
          {/* Replace old adhoc-project-applications routes with project-specific routes */}
          {/* Old: */}
          {/* <Route path="adhoc-project-applications" element={<AdminApplications />} />
          <Route path="adhoc-project-applications/:applicationId" element={<AdminApplicationDetails />} /> */}
          
          {/* New routes for project-specific application management */}
          <Route path="adhoc-project-applications/status/:projectId" element={<AdminApplications />} />
          <Route path="adhoc-project-applications/status/:projectId/:applicationId" element={<AdminApplicationDetails />} />
          <Route path="report-bug" element={<UserBugReporter />} />
          <Route path="academicanalysis" element ={<Academicanalysis />} />
        </Route>
        <Route path="/sg" element={<Signup />} />
        <Route path="/log.a" element={<Loginadmin />} />
        <Route path="/sg.a" element={<Signupadmin />} />
        <Route path="/faculty-login" element={<LoginFaculty />} />
        <Route path="/faculty-auto-login" element={<FacultyAutoLogin />} />
        <Route path="/faculty-forget-password" element={<FacultyForgotPassword />} />
      </Routes>
    </Router>
  );
}

// function ProtectedRoute({ children }) {
//   const [loading, setLoading] = useState(true);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const navigate = useNavigate();
//   useEffect(() => {
//     const checkUser = async () => {
//       setLoading(true);
//       try {
//         const response = await axios.get("/api/v1/users/get-user");
//         if (response.status == 200) {
//           setIsAuthenticated(true);
//         }
//       } catch (err) {
//         // console.log("Error fetching user!", err);
//       } finally {
//         setLoading(false);
//       }
//       if (!isAuthenticated) {
//         setLoading(true);
//         try {
//           const response = await axios.get("/api/v1/admin/get-admin");
//           if (response.status == 200) {
//             setIsAuthenticated(true);
//           }
//         } catch (err) {
//           // console.log("Error fetching admin!", err);
//         } finally {
//           setLoading(false);
//         }
//       }
//       if (!isAuthenticated) {
//         setLoading(true);
//         try {
//           const response = await axios.get("/api/v1/prof/getcurrentProf");
//           if (response.status == 200) {
//             setIsAuthenticated(true);
//           }
//         } catch (err) {
//           // console.log("Error fetching admin!", err);
//         } finally {
//           setLoading(false);
//         }
//       }
//     };
//     checkUser();
//   }, []);
//   if (loading) {
//     return (
//       <div className="h-screen w-full flex flex-col justify-center items-center">
//         <HashLoader size={150} />
//         <div className="text-xl py-10 flex font-bold font">
//           LOADING
//           <SyncLoader
//             className="translate-y-3"
//             size={5}
//             speedMultiplier={0.75}
//           />
//         </div>
//       </div>
//     );
//   }
//   if (!isAuthenticated) {
//     navigate("/");
//     return null;
//   }
//   return children;
// }

function ProtectAdmin({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const checkAdmin = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/v1/admin/get-admin");
        if (response.status == 200) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        // console.log("Error fetching admin!", error);
      } finally {
        setLoading(false);
      }
    };
    checkAdmin();
  }, []);
  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col justify-center items-center">
        <HashLoader size={150} />
        <div className="text-xl py-10 flex font-bold font">
          LOADING
          <SyncLoader
            className="translate-y-3"
            size={5}
            speedMultiplier={0.75}
          />
        </div>
      </div>
    );
  }
  if (!isAuthenticated) {
    navigate("/");
    return null;
  }
  return children;
}

function ProtectFaculty({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const checkFaculty = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/v1/prof/getcurrentProf");
        if (response.status == 200) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        // console.log("Error fetching faculty!", error);
      } finally {
        setLoading(false);
      }
    };
    checkFaculty();
  }, []);
  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col justify-center items-center">
        <HashLoader size={150} />
        <div className="text-xl py-10 flex font-bold font">
          LOADING
          <SyncLoader
            className="translate-y-3"
            size={5}
            speedMultiplier={0.75}
          />
        </div>
      </div>
    );
  }
  if (!isAuthenticated) {
    navigate("/");
    return null;
  }
  return children;
}
function ProtectUser({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const checkUser = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/v1/users/get-user");
        if (response.status == 200) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        // console.log("Error fetching user!", error);
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);
  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col justify-center items-center">
        <HashLoader size={150} />
        <div className="text-xl py-10 flex font-bold font">
          LOADING
          <SyncLoader
            className="translate-y-3"
            size={5}
            speedMultiplier={0.75}
          />
        </div>
      </div>
    );
  }
  if (!isAuthenticated) {
    navigate("/");
    return null;
  }
  return children;
}

ProtectAdmin.propTypes = {
  children: PropTypes.node.isRequired,
};

ProtectFaculty.propTypes = {
  children: PropTypes.node.isRequired,
};

ProtectUser.propTypes = {
  children: PropTypes.node.isRequired,
};

// ProtectedRoute.propTypes = {
//   children: PropTypes.node.isRequired,
// };
