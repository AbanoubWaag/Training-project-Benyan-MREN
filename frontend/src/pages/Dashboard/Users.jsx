import FormDashboard from "../../components/ui/FormDashboard/FormDashboard";
import TableDashboard from "../../components/ui/TableDashboard/TableDashboard";
import { Outlet } from "react-router-dom";

function Users()  {
    return (
       
        <section className="py-4">
        
       <Outlet />
        </section>
    );
}

export default Users;











