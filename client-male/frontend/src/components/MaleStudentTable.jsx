export default function MaleStudentTable({ students }) {
  // JURUS KILAT: Saring semua data, buang yang namanya kosong atau tidak terdefinisi (Ghost Data)
  const validStudents = students 
    ? students.filter((student) => student.name && student.name.trim() !== "") 
    : [];

  // Gunakan validStudents untuk mengecek kekosongan data
  if (validStudents.length === 0) {
    return (
      <div className="text-center py-12 bg-blue-50 rounded-2xl border-2 border-dashed border-blue-200">
        <span className="text-4xl block mb-3">🚹</span>
        <p className="text-blue-800 font-bold text-lg">Belum ada data siswa Laki-laki.</p>
        <p className="text-blue-600 text-sm mt-1">Data akan otomatis muncul saat ditambahkan dari Server Utama.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 bg-white">
        <thead className="bg-gradient-to-r from-blue-600 to-blue-800">
          <tr>
            <th className="px-8 py-5 text-left text-xs font-extrabold text-white uppercase tracking-wider">Nama Siswa</th>
            <th className="px-8 py-5 text-left text-xs font-extrabold text-white uppercase tracking-wider">Umur</th>
            <th className="px-8 py-5 text-left text-xs font-extrabold text-white uppercase tracking-wider">Gender</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {/* Gunakan validStudents yang sudah bersih dari Ghost Data */}
          {validStudents.map((student) => (
            <tr key={student._id} className="hover:bg-blue-50 transition-all duration-200">
              <td className="px-8 py-5 whitespace-nowrap text-sm font-bold text-slate-800">
                {student.name}
              </td>
              <td className="px-8 py-5 whitespace-nowrap text-sm font-medium text-slate-700">
                {student.age}
              </td>
              <td className="px-8 py-5 whitespace-nowrap text-sm">
                <span className="px-4 py-1.5 inline-flex text-xs leading-5 font-bold rounded-full bg-blue-100 text-blue-800 border border-blue-200 shadow-sm">
                  Male
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}