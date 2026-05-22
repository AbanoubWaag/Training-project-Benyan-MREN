import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { DraftProvider } from "./context/DraftContext";
import Dashboard from "./pages/Dashboard/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <DraftProvider>
        <Dashboard />
      </DraftProvider>
    </BrowserRouter>
  );
}

export default App;
