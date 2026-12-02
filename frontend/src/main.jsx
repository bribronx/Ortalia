import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from "react-router";
import LandingPage from './pages/LandingPage.jsx'
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Home from "./pages/Home.jsx";
import Plants from "./pages/Plants.jsx";
import PlantsDetail from "./pages/PlantsDetail.jsx";
import UserPlants from "./pages/UserPlants.jsx"; 
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AppLayout from "./components/AppLayout.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import UserPlantsDetail from './pages/UserPlantsDetail.jsx';
import Profile from './pages/Profile.jsx';

const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/registrati",
        element: <Register />,
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <AppLayout />,
                children: [
                    {
                        path: "/home",
                        element: <Home />,
                    },
                    {
                        path: "/profile",
                        element: <Profile/>
                    },
                    {
                        path: "/piante",
                        element: <Plants />,
                    },
                    {
                        path: "/my-plants",
                        element: <UserPlants />,
                    },
                    {
                        path: "/my-plants/:plantId",
                        element: <UserPlantsDetail/>
                    },
                    {
                        path: "/plants/:id",
                        element: <PlantsDetail />,
                    }
                ],
            },
        ],
    },
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </StrictMode>,
)
