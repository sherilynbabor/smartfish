function Navbar() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">

      <h2 className="text-xl font-semibold text-slate-700">
        Marine Survey System
      </h2>

      <div className="flex items-center gap-4">

        <span className="text-gray-500">
          Welcome, User
        </span>

        <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
          U
        </div>

      </div>

    </header>
  );
}

export default Navbar;