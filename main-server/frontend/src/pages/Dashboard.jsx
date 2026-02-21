import { useEffect, useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../api/studentApi";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error("Gagal memuat data:", error);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (form) => {
    try {
      if (editingStudent) {
        // Proses Update Data
        await updateStudent(editingStudent._id, form);
        setEditingStudent(null);
      } else {
        // Proses Tambah Data Baru
        await createStudent(form);
      }
      loadStudents(); // Refresh tabel setelah berhasil
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
      alert("Gagal menyimpan data. Pastikan Server backend menyala.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Apakah kamu yakin ingin menghapus data siswa ini?")) {
      try {
        await deleteStudent(id);
        loadStudents(); // Refresh tabel setelah terhapus
      } catch (error) {
        console.error("Gagal menghapus data:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto mb-10 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight mb-2">
          Sistem Manajemen Siswa
        </h1>
        <p className="text-blue-600 text-lg font-medium">
          Server Utama - Pusat Sinkronisasi Data (Source of Truth)
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3">
                {editingStudent ? "✏️" : "➕"}
              </span>
              {editingStudent ? "Edit Siswa" : "Tambah Siswa"}
            </h2>
            <StudentForm onSubmit={handleSubmit} editingStudent={editingStudent} />
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg mr-3">
                📋
              </span>
              Daftar Semua Siswa
            </h2>
            <StudentTable
              students={students}
              onEdit={setEditingStudent}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}