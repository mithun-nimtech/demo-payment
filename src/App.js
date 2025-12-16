import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import PaymentPage from "./components/PaymentPage";
import "./styles/App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <div className="main">
        <TopBar />
        <PaymentPage />
      </div>
    </div>
  );
}

export default App;
