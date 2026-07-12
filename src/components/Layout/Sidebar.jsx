import { NavLink } from "react-router-dom";

function Sidebar() {

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
    },
    {
      name: "Upload",
      path: "/upload",
    },
    {
      name: "Detection",
      path: "/detection",
    },
    {
      name: "History",
      path: "/history",
    },
    {
      name: "Statistics",
      path: "/statistics",
    },
    {
      name: "Reports",
      path: "/reports",
    },
    {
      name: "Settings",
      path: "/settings",
    },
    {
      name: "About",
      path: "/about",
    },
  ];


  return (
    <aside className="w-64 bg-slate-800 text-white min-h-screen">

      {/* Logo */}
      <div className="p-6 border-b border-slate-700">

        <h1 className="text-2xl font-bold">
          Reef AI
        </h1>

        <p className="text-sm text-slate-300">
          Marine Survey Platform
        </p>

      </div>


      {/* Navigation */}
      <nav className="p-4 space-y-2">

        {menuItems.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `
              block px-4 py-3 rounded-lg transition
              ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }
              `
            }
          >
            {item.name}
          </NavLink>

        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;