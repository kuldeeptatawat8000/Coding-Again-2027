import DashboardLayout from "../../../PeopleHubs/src/components/layout/DashboardLayout";
import Header from "../../../PeopleHubs/src/components/layout/Header";
import Sidebar from "../../../PeopleHubs/src/components/layout/Sidebar";

const Dashboard = () => {
  return (
    <>
      <section className="w-full bg-background m-auto h-screen flex">
        <div className="w-65 bg-sidebar h-full ">
          <Sidebar />
        </div>
        <div className="w-full ">
          <Header />
          <DashboardLayout />
        </div>
      </section>
    </>
  );
};

export default Dashboard;
