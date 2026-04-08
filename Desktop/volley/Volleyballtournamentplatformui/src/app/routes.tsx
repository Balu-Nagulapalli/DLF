import { createBrowserRouter } from "react-router";
import { MainLayout } from "./components/MainLayout";
import { HomeScreen } from "./components/screens/HomeScreen";
import { ScheduleScreen } from "./components/screens/ScheduleScreen";
import { PointsTableScreen } from "./components/screens/PointsTableScreen";
import { GalleryScreen } from "./components/screens/GalleryScreen";
import { AdminPanel } from "./components/screens/AdminPanel";
import { BigScreenMode } from "./components/screens/BigScreenMode";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: HomeScreen },
      { path: "schedule", Component: ScheduleScreen },
      { path: "points", Component: PointsTableScreen },
      { path: "gallery", Component: GalleryScreen },
    ],
  },
  {
    path: "/admin",
    Component: AdminPanel,
  },
  {
    path: "/bigscreen",
    Component: BigScreenMode,
  },
]);
