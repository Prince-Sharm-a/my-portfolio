import "@/App.css";
import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  ScrollRestoration,
} from "react-router-dom";
const Home = lazy(() => import("@/pages/home"));
const LoadingScreen = lazy(() => import("@/components/LoadingScreen"));

function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
    ],
  },
], {
  basename: "/prince-sharma",
});

function App() {
  // const [showStartupScreen, setShowStartupScreen] = useState(true);

  // useEffect(() => {
  //   const timer = window.setTimeout(() => setShowStartupScreen(false), 1800);
  //   return () => window.clearTimeout(timer);
  // }, []);

  // if (showStartupScreen) {
  //   return <LoadingScreen />;
  // }

  return (
    <Suspense fallback={<LoadingScreen />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
