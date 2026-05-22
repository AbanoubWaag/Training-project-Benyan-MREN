import { Routes, Route } from "react-router-dom";
import Footer from "../../components/Dashboard/footer/Footer";
import Navbar from "../../components/Dashboard/Navbar/Navbar";
import Sidebar from "../../components/Dashboard/Sidebar/Sidebar";
import HomeDashbored from "./HomeDashbored";
import Users from "./Users";
import Projects from "./Projects";
import Developers from "./Developers";
import TableDashboard from "../../components/ui/TableDashboard/TableDashboard";
import FormDashboard from "../../components/ui/FormDashboard/FormDashboard";

function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomeDashbored />} />

            <Route path="/users" element={<Users />}>
              <Route index element={<TableDashboard title="Users" />} />
              <Route path="add" element={<FormDashboard section="users" title="User" />} />
            </Route>

            <Route path="/projects" element={<Projects />}>
              <Route index element={<TableDashboard title="Projects" />} />
              <Route path="add" element={<FormDashboard section="projects" title="Project" />} />
            </Route>

            <Route path="/developers" element={<Developers />}>
              <Route index element={<TableDashboard title="Developers" />} />
              <Route path="add" element={<FormDashboard section="developers" title="Developer" />} />
            </Route>
          </Routes>
        </main>
      </div>
      <Footer />
    </>
  );
}

export default Dashboard;
