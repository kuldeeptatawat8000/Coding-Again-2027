import DashboardLayout from "../../../PeopleHubs/src/components/layout/DashboardLayout";
import Header from "../../../PeopleHubs/src/components/layout/Header";
import Sidebar from "../../../PeopleHubs/src/components/layout/Sidebar";

const Dashboard = () => {
  return (
    <>
      <section className="w-full h-screen flex justify-center items-center">
        <div className="w-1/2 h-full bg-amber-300">
          <Sidebar />
        </div>
        <div>
          <Header />
          <DashboardLayout />
        </div>
      </section>
    </>
  );
};

export default Dashboard;
