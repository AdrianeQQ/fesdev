import { useEffect, useState } from "react";
import { api } from "../api.js";
import RunsTable from "../components/RunsTable.jsx";
import StudentsList from "../components/StudentsList.jsx";
import StudentModules from "../components/StudentModules.jsx";

export default function Dashboard({ token, onLogout }) {
  const [modules, setModules] = useState([]);
  const [moduleId, setModuleId] = useState("");
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lockLoading, setLockLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [activeTab, setActiveTab] = useState("unlock");
  const [selectedStudent, setSelectedStudent] = useState(null);

  async function load() {
    const [mods, r] = await Promise.all([
      api("/course-modules", { token }),
      api("/runs", { token }),
    ]);
    setModules(mods);
    setRuns(r);
    if (mods[0]) setModuleId(String(mods[0].id));
  }

  useEffect(() => {
    load();
  }, []);

  async function unlockAll() {
    if (!moduleId) return;
    setLoading(true);
    setMsg("");
    try {
      const run = await api("/runs", {
        method: "POST",
        body: { moduleId: Number(moduleId) },
        token,
      });
      setMsg(
        `Unlock completed: ${run.successCount} success, ${run.failureCount} failed`
      );
      const r = await api("/runs", { token });
      setRuns(r);
    } catch (e) {
      setMsg("Error while running unlock");
    } finally {
      setLoading(false);
    }
  }

  async function lockAll() {
    if (!moduleId) return;
    setLockLoading(true);
    setMsg("");
    try {
      const run = await api("/runs/lock", {
        method: "POST",
        body: { moduleId: Number(moduleId) },
        token,
      });
      setMsg(
        `Lock completed: ${run.successCount} success, ${run.failureCount} failed`
      );
      const r = await api("/runs", { token });
      setRuns(r);
    } catch (e) {
      setMsg("Error while running lock - endpoint may not be implemented yet");
    } finally {
      setLockLoading(false);
    }
  }

  const handleBackToStudents = () => {
    setSelectedStudent(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="bg-neutral-900 border-b border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold">FES Module Unlocker</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-300">Admin Panel</span>
              <button
                onClick={onLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="bg-neutral-900 border-b border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => {
                setActiveTab("unlock");
                setSelectedStudent(null);
              }}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "unlock" && !selectedStudent
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              Bulk Operations
            </button>
            <button
              onClick={() => {
                setActiveTab("students");
                setSelectedStudent(null);
              }}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "students" && !selectedStudent
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              Students
            </button>
          </nav>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedStudent ? (
          <StudentModules
            token={token}
            student={selectedStudent}
            onBack={handleBackToStudents}
          />
        ) : activeTab === "unlock" ? (
          <>
            <div className="bg-neutral-900 rounded-xl p-6 mb-8 border border-neutral-700">
              <h3 className="text-lg font-semibold mb-4">
                Bulk module operations for all students
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-4">
                <select
                  value={moduleId}
                  onChange={(e) => setModuleId(e.target.value)}
                  className="flex-1 bg-neutral-700 border border-neutral-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.code} - {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={unlockAll}
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 flex-1 justify-center"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Unlocking...
                    </>
                  ) : (
                    "Unlock for All Students"
                  )}
                </button>
                <button
                  onClick={lockAll}
                  disabled={lockLoading}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 flex-1 justify-center"
                >
                  {lockLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Locking...
                    </>
                  ) : (
                    "Lock for All Students"
                  )}
                </button>
              </div>
              {msg && (
                <div
                  className={`mt-4 p-3 rounded-lg ${
                    msg.includes("Error")
                      ? "bg-red-900/20 border border-red-800 text-red-400"
                      : "bg-green-900/20 border border-green-800 text-green-400"
                  }`}
                >
                  {msg}
                </div>
              )}
            </div>
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-700">
              <h3 className="text-lg font-semibold mb-4">Recent runs</h3>
              <RunsTable runs={runs} />
            </div>
          </>
        ) : (
          <StudentsList token={token} onSelectStudent={setSelectedStudent} />
        )}
      </div>
    </div>
  );
}
