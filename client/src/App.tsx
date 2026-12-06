import { Route, Routes } from "react-router-dom";

import { RedirectIfSignedIn, RequireAuth } from "./components/auth/RouteGuards";
import AppShell from "./components/layout/AppShell";
import ApplicationPage from "./pages/ApplicationPage";
import CastwisePage from "./pages/CastwisePage";
import DsaPage from "./pages/DsaPage";
import HomePage from "./pages/HomePage";
import JobFormPage from "./pages/JobFormPage";
import JobPage from "./pages/JobPage";
import JobsPage, { JobsIndex } from "./pages/JobsPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ResumePage from "./pages/ResumePage";
import ResumesPage, { ResumesIndex } from "./pages/ResumesPage";
import SignupPage from "./pages/SignupPage";
import SkillPracticePage from "./pages/SkillPracticePage";
import PracticeItemPage from "./pages/PracticeItemPage";
import PracticePage, { PracticeIndex } from "./pages/PracticePage";
import SkillsPage from "./pages/SkillsPage";
import SkillTestPage from "./pages/SkillTestPage";
import TrackerPage, { TrackerIndex } from "./pages/TrackerPage";
import TimeLogPage from "./pages/TimeLogPage";

export default function App() {
  return (
    <Routes>
      {/* sign-in and sign-up: for signed-out visitors only */}
      <Route element={<RedirectIfSignedIn />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />
      </Route>

      {/* everything else needs a signed-in user */}
      <Route element={<RequireAuth />}>
        {/* the test and the practice sets open in their own browser tab, outside the app shell */}
        <Route path="skills/:skillId/test" element={<SkillTestPage />} />
        <Route path="skills/:skillId/practice" element={<SkillPracticePage />} />

        {/* the app itself */}
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="time" element={<TimeLogPage />} />
          {/* Jobs and Resumes are split pages: the list is the parent, the chosen item is the child */}
          <Route path="jobs" element={<JobsPage />}>
            <Route index element={<JobsIndex />} />
            <Route path=":id" element={<JobPage />} />
            <Route path=":id/edit" element={<JobFormPage />} />
          </Route>
          <Route path="resumes" element={<ResumesPage />}>
            <Route index element={<ResumesIndex />} />
            <Route path=":id" element={<ResumePage />} />
          </Route>
          <Route path="tracker" element={<TrackerPage />}>
            <Route index element={<TrackerIndex />} />
            <Route path=":id" element={<ApplicationPage />} />
          </Route>
          <Route path="skills" element={<SkillsPage />} />
          <Route path="skills/dsa" element={<DsaPage />} />
          <Route path="skills/castwise/:partId" element={<CastwisePage />} />
          <Route path="skills/castwise/:partId/:chapterId" element={<CastwisePage />} />
          {/* a practice part of the Machine coding section: the list is the parent, the chosen task is the child */}
          <Route path="skills/practice/:partId" element={<PracticePage />}>
            <Route index element={<PracticeIndex />} />
            <Route path=":itemId" element={<PracticeItemPage />} />
          </Route>
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>
    </Routes>
  );
}
