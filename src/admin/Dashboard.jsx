// src/admin/Dashboard.jsx
const Dashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-6 bg-white shadow rounded">Total Products: 20</div>
        <div className="p-6 bg-white shadow rounded">Total Orders: 5</div>
        <div className="p-6 bg-white shadow rounded">Active Offers: 2</div>
      </div>
    </div>
  );
};
export default Dashboard;
