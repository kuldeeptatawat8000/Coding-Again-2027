import { Routes, Route } from "react-router-dom";
import Dashboard from "../../PeopleHubs/src/pages/Dashboard";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </>
  );
};

export default App;
