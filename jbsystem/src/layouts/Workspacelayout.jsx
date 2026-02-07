import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function WorkspaceLayout({ children }) {
  return (
    <div className="h-screen flex flex-col bg-gray-200">
      {/* Navbar */}
      <Navbar />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-100">
          {children}
        </main>
      </div>
    </div>
  );
}
