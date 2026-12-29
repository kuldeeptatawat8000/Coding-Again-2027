import { Link } from "react-router-dom";
import {
  MdDashboard,
  MdCompareArrows,
  MdFileDownload,
  MdSettings,
} from "react-icons/md";
import { HiUsers } from "react-icons/hi";
import { GiNetworkBars } from "react-icons/gi";
import { FaHeart } from "react-icons/fa";
const Sidebar = () => {
  const navIcon = [
    {
      icon: <MdDashboard />,
      name: "Dashboard",
    },
    {
      icon: <HiUsers />,
      name: "Users",
    },
    {
      icon: <GiNetworkBars />,
      name: "Analytics",
    },
    {
      icon: <FaHeart />,
      name: "Favorites",
    },
    {
      icon: <MdCompareArrows />,
      name: "Compare Users",
    },
    {
      icon: <MdFileDownload />,
      name: "Export Data",
    },
    {
      icon: <MdSettings />,
      name: "Settings",
    },
  ];
  return (
    <>
      <div className="w-full h-screen flex flex-col gap-7">
        <Link to={"/"}>
          <img
            className="w-full py-2 px-5 "
            src="./peoplehub-logo-header.png"
            alt=""
          />
        </Link>

        <div className="flex flex-col justify-start px-2 gap-3 items-start">
          {navIcon.map((navicon) => (
            <Link className="flex w-44 gap-2 justify-start  hover:bg-sidebar-hover hover:text-background delay-100 text-[15px] ease-in-out text-foreground py-3 px-3  rounded-button items-center hover:font-bold  font-bold">
              {navicon.icon} {navicon.name}
            </Link>
          ))}
        </div>

        
      </div>
    </>
  );
};

export default Sidebar;
