import "../styles/TopBar.css";

const TopBar = () => {
  return (
    <div className="topbar">
      <div>
        <h3>Good Morning, Alsha Jhon</h3>
        <p>Check Your Daily Task & schedules</p>
      </div>

      <div className="info">
        <span>Email: john@example.com</span>
        <span>Course: Python Full Stack</span>
        <span>Batch: AI (Morning)</span>
      </div>
    </div>
  );
};

export default TopBar;
