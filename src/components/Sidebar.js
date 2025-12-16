import { FaHome, FaShoppingCart, FaClipboardList, FaUniversity, FaCreditCard } from "react-icons/fa";
import "../styles/Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2>Student Dashboard</h2>

      <div className="profile">
        <img src="https://i.pravatar.cc/100?img=47" alt="student" />
        <p className="welcome">Welcome</p>
        <h3>Alsha Jhon</h3>
      </div>

      <ul>
        <li><FaHome /> Dashboard</li>
        <li><FaShoppingCart /> My Courses</li>
        <li><FaClipboardList /> Attendance</li>
        <li><FaUniversity /> Tasks</li>
        <li className="active"><FaCreditCard /> Payments</li>
      </ul>

      <div className="bottom">
        <p>Messages</p>
        <p>Settings</p>
      </div>
    </aside>
  );
};

export default Sidebar;
