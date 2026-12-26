import { Routes, Route } from "react-router-dom";
import Dashboard from "../../PeopleHubs/src/pages/Dashboard";
import Users from "../../PeopleHubs/src/pages/Users";
import Analytics from "../../PeopleHubs/src/pages/Analytics";
import CompareUsers from "../../PeopleHubs/src/pages/CompareUsers";
import ExportData from "../../PeopleHubs/src/pages/ExportData";
import Favorites from "../../PeopleHubs/src/pages/Favorites";
import Settings from "../../PeopleHubs/src/pages/Settings";
const App = () => {
  return (
    <>
      <h1 className="border text-8xl">Hello</h1>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/compare-users" element={<CompareUsers />} />
        <Route path="/export-data" element={<ExportData />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="settings/" element={<Settings />} />
      </Routes>
    </>
  );
};

export default App;
