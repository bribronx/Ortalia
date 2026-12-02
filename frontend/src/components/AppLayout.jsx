import { Outlet, NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import AppNavbar from "./Navbar";
import { Button } from "react-bootstrap";
import { User, LogOut } from "lucide-react";

const NAV_ITEMS = [
    { label: "Home", to: "/home" },
    { label: "Le mie piante", to: "/my-plants" },
    { label: "Scopri piante", to: "/piante" },
];

export default function AppLayout() {
    const { handleLogout } = useAuth();
    const navigate = useNavigate();
    
    return (
        <div className="min-vh-100 d-flex flex-column">
            <AppNavbar
                brandTo="/home"
                actions={
                    <>
                        <Button
                            variant="outline-success"
                            size="sm"
                            className="d-flex align-items-center gap-1 hover-icon-black"
                            onClick={() => navigate("/profile")}
                        >
                            <User size={18} className="user-svg" />
                            <span>Profilo</span>
                        </Button>

                        <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={handleLogout}
                            className="d-flex align-items-center gap-1"
                        >
                            <LogOut size={16} />
                            <span>Esci</span>
                        </Button>
                    </>
                }
            >
                {NAV_ITEMS.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `nav-link rounded-pill px-4 py-1 fw-semibold fs-5 text-center transition-all ${
                                isActive
                                    ? "bg-success text-white shadow-sm"
                                    : "text-secondary"
                            }`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </AppNavbar>

            <main className="flex-grow-1">
                <Outlet />
            </main>
        </div>
    );
}
