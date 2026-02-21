export default function FemaleStudentTable({ students }) {
  // Saring data agar tidak menampilkan baris kosong
  const validStudents = students 
    ? students.filter((student) => student.name && student.name.trim() !== "") 
    : [];

  if (validStudents.length === 0) {
    return (
      <div className="text-center py-12 bg-rose-50 rounded-2xl border-2 border-dashed border-rose-200">
        <span className="text-4xl block mb-3">🚺</span>
        <p className="text-rose-800 font-bold text-lg">Belum ada data siswa Perempuan.</p>
        <p className="text-rose-600 text-sm mt-1">Data akan otomatis muncul dari Server Utama.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 bg-white">
        <thead className="bg-gradient-to-r from-pink-500 to-rose-600">
          <tr>
            <th className="px-8 py-5 text-left text-xs font-extrabold text-white uppercase tracking-wider">Nama Siswa</th>
            <th className="px-8 py-5 text-left text-xs font-extrabold text-white uppercase tracking-wider">Umur</th>
            <th className="px-8 py-5 text-left text-xs font-extrabold text-white uppercase tracking-wider">Gender</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {validStudents.map((student) => (
            <tr key={student._id} className="hover:bg-rose-50 transition-all duration-200">
              <td className="px-8 py-5 whitespace-nowrap text-sm font-bold text-slate-800">
                {student.name}
              </td>
              <td className="px-8 py-5 whitespace-nowrap text-sm font-medium text-slate-700">
                {student.age}
              </td>
              <td className="px-8 py-5 whitespace-nowrap text-sm">
                <span className="px-4 py-1.5 inline-flex text-xs leading-5 font-bold rounded-full bg-pink-100 text-pink-800 border border-pink-200 shadow-sm">
                  Female
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}