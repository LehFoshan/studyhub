import type { RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/home/page";
import Auth from "@/pages/auth/page";
import Dashboard from "@/pages/dashboard/page";
import Papers from "@/pages/papers/page";
import Resources from "@/pages/resources/page";
import Practice from "@/pages/practice/page";
import Subjects from "@/pages/subjects/page";
import Diagnostic from "@/pages/diagnostic/page";
import Plan from "@/pages/plan/page";
import Lesson from "@/pages/lesson/page";
import Learn from "@/pages/learn/page";
import LearnSubject from "@/pages/learn/subject/page";
import LearnTopic from "@/pages/learn/topic/page";
import Flashcards from "@/pages/flashcards/page";
import Progress from "@/pages/progress/page";
import CalendarPage from "@/pages/calendar/page";
import PracticeSession from "@/pages/practice/session/page";
import BusinessCourse from "@/pages/business-0450/page";
import ExamBank from "@/pages/exam-bank/page";
import AdminPage from "@/pages/admin/page";
import ClassroomPage from "@/pages/classroom/page";
import ClassTaskPage from "@/pages/classroom/task/page";
import SettingsPage from "@/pages/settings/page";
import PeriodicTablePage from "@/pages/periodic-table/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/auth",
    element: <Auth />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/papers",
    element: <Papers />,
  },
  {
    path: "/resources",
    element: <Resources />,
  },
  {
    path: "/practice",
    element: <Practice />,
  },
  {
    path: "/practice/session",
    element: <PracticeSession />,
  },
  {
    path: "/calendar",
    element: <CalendarPage />,
  },
  {
    path: "/subjects",
    element: <Subjects />,
  },
  {
    path: "/diagnostic",
    element: <Diagnostic />,
  },
  {
    path: "/plan",
    element: <Plan />,
  },
  {
    path: "/lesson/:id",
    element: <Lesson />,
  },
  {
    path: "/learn",
    element: <Learn />,
  },
  {
    path: "/learn/:code",
    element: <LearnSubject />,
  },
  {
    path: "/learn/:code/:topicIndex",
    element: <LearnTopic />,
  },
  {
    path: "/business-0450",
    element: <BusinessCourse />,
  },
  {
    path: "/exam-bank/:code",
    element: <ExamBank />,
  },
  {
    path: "/classroom",
    element: <ClassroomPage />,
  },
  {
    path: "/classroom/task/:taskId",
    element: <ClassTaskPage />,
  },
  {
    path: "/periodic-table",
    element: <PeriodicTablePage />,
  },
  {
    path: "/settings",
    element: <SettingsPage />,
  },
  {
    path: "/admin",
    element: <AdminPage />,
  },
  {
    path: "/flashcards",
    element: <Flashcards />,
  },
  {
    path: "/progress",
    element: <Progress />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;