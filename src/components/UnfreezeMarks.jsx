import React, { useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Swal from "sweetalert2";
import { Search, RefreshCw, X, Unlock, User } from "lucide-react";
import FrozenMarksBadge from "./FrozenMarksBadge";

const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]
  );

export default function UnfreezeMarks({ isEmbedded = false }) {
  const [rollNumber, setRollNumber] = useState("");
  const [searching, setSearching] = useState(false);
  const [clearingKey, setClearingKey] = useState(null);
  const [data, setData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    const query = rollNumber.trim();
    if (!query) {
      toast.warn("Please enter a roll number to search");
      return;
    }

    setSearching(true);
    setErrorMsg("");
    setData(null);
    try {
      const response = await axios.get("/api/v1/admin/marks/search", {
        params: { rollNumber: query },
        withCredentials: true,
      });
      setData(response.data?.data || null);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        `No student found with roll number "${query}"`;
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSearching(false);
    }
  };

  const handleClear = () => {
    setRollNumber("");
    setData(null);
    setErrorMsg("");
  };

  const handleUnfreeze = async (row) => {
    const { student } = data;
    const result = await Swal.fire({
      icon: "warning",
      title: "Unfreeze & clear marks?",
      html: `<p><b>${escapeHtml(row.label)}</b> marks <b>${row.marks}/${row.maxMarks}</b> for <b>${escapeHtml(student.fullName)}</b> (${escapeHtml(student.rollNumber)}) will be cleared.</p><p style="margin-top:8px">The mentor will be able to submit marks again. This cannot be undone.</p>`,
      showCancelButton: true,
      confirmButtonText: "Unfreeze & Clear",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
      focusCancel: true,
    });
    if (!result.isConfirmed) return;

    setClearingKey(row.key);
    try {
      const response = await axios.post(
        "/api/v1/admin/marks/unfreeze",
        { rollNumber: student.rollNumber, key: row.key },
        { withCredentials: true }
      );
      setData(response.data?.data || null);
      toast.success(
        response.data?.message ||
          `${row.label} marks cleared and unfrozen for ${student.rollNumber}`
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to clear marks");
    } finally {
      setClearingKey(null);
    }
  };

  return (
    <div className={isEmbedded ? "w-full" : "w-full max-w-5xl mx-auto"}>
      {!isEmbedded && <ToastContainer />}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-2">
          <Unlock className="w-6 h-6 text-amber-600" />
          <h2 className="text-xl font-bold text-gray-900">
            Unfreeze &amp; Clear Marks
          </h2>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Search a student by roll number to see their Summer Training, Minor
          Project, Major Project and Project 1 marks. Clearing a mark sets it
          back to 0 and unfreezes it so the mentor can submit it again.
        </p>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="Enter Roll Number (e.g. BTECH/10001/22)"
              className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-gray-900 placeholder-gray-400 uppercase tracking-wide font-medium"
              disabled={searching}
            />
            {rollNumber && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={searching || !rollNumber.trim()}
            className="flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors shadow-sm whitespace-nowrap"
          >
            {searching ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Search
              </>
            )}
          </button>
        </form>

        {errorMsg && !data && (
          <p className="mt-4 text-sm text-red-600">{errorMsg}</p>
        )}

        {data && (
          <div className="mt-6">
            <div className="flex items-center gap-3 mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <User className="w-8 h-8 text-gray-500" />
              <div>
                <p className="font-semibold text-gray-900">
                  {data.student.fullName?.toUpperCase()}
                </p>
                <p className="text-sm text-gray-600">
                  {data.student.rollNumber}
                  {data.student.batch ? ` · Batch K${data.student.batch}` : ""}
                  {data.student.branch ? ` · ${data.student.branch.toUpperCase()}` : ""}
                  {data.student.section ? ` · Sec ${data.student.section}` : ""}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-black">
                  <tr>
                    {["Course", "Marks", "Status", "Action"].map((h) => (
                      <th
                        key={h}
                        className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {data.marks.map((row) => {
                    const canClear = row.frozen || row.marks > 0;
                    return (
                      <tr key={row.key} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {row.label}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {row.frozen ? (
                            <FrozenMarksBadge marks={row.marks} maxMarks={row.maxMarks} />
                          ) : (
                            `${row.marks}/${row.maxMarks}`
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {row.frozen ? (
                            <span className="text-green-700 font-medium">
                              Frozen
                              {row.frozenAt
                                ? ` on ${new Date(row.frozenAt).toLocaleDateString()}`
                                : ""}
                            </span>
                          ) : (
                            <span className="text-gray-500">Open for mentor</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button
                            type="button"
                            disabled={!canClear || clearingKey !== null}
                            onClick={() => handleUnfreeze(row)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-600 hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold"
                          >
                            {clearingKey === row.key ? (
                              <RefreshCw className="w-4 h-4 animate-spin" />
                            ) : (
                              <Unlock className="w-4 h-4" />
                            )}
                            Unfreeze &amp; Clear
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

UnfreezeMarks.propTypes = {
  isEmbedded: PropTypes.bool,
};
