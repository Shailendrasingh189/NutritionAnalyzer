import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen">
        <Navbar/>
        <main className="max-w-layout mx-auto px-6 py-6">
            <Outlet/>
        </main>
    </div>
  )
}

export default DashboardLayout