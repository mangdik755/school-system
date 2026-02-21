import { useEffect, useState } from "react";
import MaleStudentTable from "../components/MaleStudentTable";
import { getMaleStudents } from "../api/studentApi";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const data = await getMaleStudents();
      setStudents(data);
    } catch (error) {
      console.error("Gagal memuat data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
    
    // Opsional: Auto-refresh setiap 5 detik agar mirroring terasa real-time
    const interval = setInterval(() => {
      loadStudents();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans text-gray-900">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Area */}
        <div className="mb-10 flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight flex items-center gap-3">
              <span className="text-4xl">🚹</span> Server Client 1
            </h1>
            <p className="text-blue-600 font-medium mt-1">
              Mirroring Khusus Data Siswa Laki-laki
            </p>
          </div>
          
          <button 
            onClick={loadStudents}
            className="mt-4 md:mt-0 bg-blue-100 hover:bg-blue-200 text-blue-800 font-bold py-2.5 px-5 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
          >
            {loading ? "Menyinkronkan..." : "🔄 Refresh Data"}
          </button>
        </div>

        {/* Tabel Area */}
        <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-100">
          <MaleStudentTable students={students} />
        </div>

      </div>
    </div>
  );
}