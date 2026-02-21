import { useState, useEffect } from "react";

export default function StudentForm({ onSubmit, editingStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "male",
  });

  useEffect(() => {
    // Perbaikan: Menambahkan fallback || "" untuk mencegah error 'uncontrolled input'
    if (editingStudent) {
      setFormData({
        name: editingStudent.name || "",
        age: editingStudent.age || "",
        gender: editingStudent.gender || "male",
      });
    } else {
      setFormData({ name: "", age: "", gender: "male" });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    // Kosongkan form setelah submit jika sedang menambah data baru
    if (!editingStudent) {
      setFormData({ name: "", age: "", gender: "male" }); 
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Nama Siswa</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border-2 border-blue-100 rounded-xl focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 outline-none transition-all"
          placeholder="Masukkan nama siswa..."
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Umur (Age)</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border-2 border-blue-100 rounded-xl focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 outline-none transition-all"
          placeholder="Contoh: 17"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Jenis Kelamin</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-blue-100 rounded-xl focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 outline-none transition-all cursor-pointer"
        >
          <option value="male">Male (Laki-laki)</option>
          <option value="female">Female (Perempuan)</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all transform hover:-translate-y-1 cursor-pointer"
      >
        {editingStudent ? "Update Data" : "Simpan Data Siswa"}
      </button>
    </form>
  );
}