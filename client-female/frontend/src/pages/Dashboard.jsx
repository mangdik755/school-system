import { useEffect, useState } from "react";
import FemaleStudentTable from "../components/FemaleStudentTable";
import { getFemaleStudents } from "../api/studentApi";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const data = await getFemaleStudents();
      setStudents(data);
    } catch (error) {
      console.error("Gagal memuat data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
    const interval = setInterval(loadStudents, 5000); // Auto-sync 5 detik
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-gray-900">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-extrabold text-pink-800 tracking-tight flex items-center gap-3">
              <span className="text-4xl">🚺</span> Server Client 2 (Female)
            </h1>
            <p className="text-pink-600 font-medium mt-1">Data Mirroring Otomatis</p>
          </div>
          <button 
            onClick={loadStudents}
            className="bg-pink-100 hover:bg-pink-200 text-pink-800 font-bold py-2.5 px-5 rounded-xl transition-all cursor-pointer"
          >
            {loading ? "Sinkronisasi..." : "🔄 Refresh Data"}
          </button>
        </div>
        <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-100">
          <FemaleStudentTable students={students} />
        </div>
      </div>
    </div>
  );
}