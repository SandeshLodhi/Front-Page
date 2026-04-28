
export default function Navbar() {
  return (
    <header className="flex flex-wrap items-center justify-between px-6 py-4 border-b bg-gray-300 shadow-sm">
      <nav className="flex items-center gap-6">
        <a href="#" className="hover:text-blue-500 ">Home</a>
        <a href="#" className="hover:text-blue-500">Contact Us</a>
      </nav>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search"
          className="border px-2 py-1 rounded"
        />
        <a href="#" className="hover:text-blue-500">Login</a>
      </div>
    </header>
  );
}
