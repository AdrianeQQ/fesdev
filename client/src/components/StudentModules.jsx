import { useState, useEffect } from "react";
import { api } from "../api.js";

export default function StudentModules({ token, student, onBack }) {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  async function loadStudentData() {
    try {
      setLoading(true);
      const studentModules = await api(`/students/${student.id}/modules`, {
        token,
      });
      setModules(studentModules);
    } catch (error) {
      console.error("Failed to load student data:", error);
      setModules([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (student) {
      loadStudentData();
    }
  }, [student]);

  async function updateModuleAccess(moduleId, unlocked) {
    setActionLoading(moduleId);
    try {
      await api("/students/modules", {
        method: "PATCH",
        body: {
          studentId: student.id,
          moduleId: moduleId,
          unlocked: unlocked,
        },
        token,
      });

      await loadStudentData();
    } catch (error) {
      console.error("Failed to update module access:", error);
      alert("Failed to update module access");
    } finally {
      setActionLoading(null);
    }
  }

  const unlockedModules = modules.filter((m) => m.unlocked);
  const lockedModules = modules.filter((m) => !m.unlocked);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-neutral-700 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div>
            <h2 className="text-2xl font-bold text-white">
              {student.displayName}
            </h2>
            <p className="text-gray-400">{student.email}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400">Student ID: {student.id}</div>
          <div className="text-sm text-gray-400">
            Joined: {new Date(student.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <>
          <div className="bg-neutral-900 rounded-xl border border-neutral-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Unlocked Modules
                </h3>
                <p className="text-gray-400 text-sm">
                  Modules that the student has access to
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {unlockedModules.map((module) => (
                <div
                  key={module.id}
                  className="bg-green-900/20 border border-green-800 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-white">
                        {module.module.code}
                      </h4>
                      <p className="text-green-300 text-sm">
                        {module.module.name}
                      </p>
                      {module.unlockedAt && (
                        <p className="text-green-400 text-xs mt-1">
                          Unlocked:{" "}
                          {new Date(module.unlockedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateModuleAccess(module.module.id, false)
                        }
                        disabled={actionLoading === module.module.id}
                        className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 px-3 py-1 rounded text-sm font-medium transition-colors duration-200 flex items-center gap-2"
                      >
                        {actionLoading === module.module.id ? (
                          <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          "Revoke Access"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {unlockedModules.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-400">No unlocked modules</p>
                </div>
              )}
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl border border-neutral-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Locked Modules
                </h3>
                <p className="text-gray-400 text-sm">
                  Modules that the student doesn't have access to
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {lockedModules.map((module) => (
                <div
                  key={module.id}
                  className="bg-red-900/20 border border-red-800 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-white">
                        {module.module.code}
                      </h4>
                      <p className="text-red-300 text-sm">
                        {module.module.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateModuleAccess(module.module.id, true)
                        }
                        disabled={actionLoading === module.module.id}
                        className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 px-3 py-1 rounded text-sm font-medium transition-colors duration-200 flex items-center gap-2"
                      >
                        {actionLoading === module.module.id ? (
                          <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          "Grant Access"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {lockedModules.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-400">No locked modules</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
      <div className="bg-neutral-900 rounded-xl border border-neutral-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Module Summary
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-neutral-750 rounded-lg">
            <div className="text-2xl font-bold text-green-400">
              {unlockedModules.length}
            </div>
            <div className="text-gray-400 text-sm">Unlocked</div>
          </div>
          <div className="text-center p-4 bg-neutral-750 rounded-lg">
            <div className="text-2xl font-bold text-red-400">
              {lockedModules.length}
            </div>
            <div className="text-gray-400 text-sm">Locked</div>
          </div>
        </div>
      </div>
    </div>
  );
}
