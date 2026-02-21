export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students || students.length === 0) {
    return (
      <div className="text-center py-10 bg-blue-50 rounded-xl border border-blue-100">
        <p className="text-blue-800 font-medium">Belum ada data siswa.</p>
        <p className="text-blue-600 text-sm mt-1">Silakan tambah data baru melalui form di samping.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 bg-white">
        <thead className="bg-blue-600">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Nama</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Umur</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Gender</th>
            <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {students.map((student) => (
            <tr key={student._id} className="hover:bg-blue-50 transition-colors duration-200">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-800">
                {student.name}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-700">
                {student.age}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${
                  student.gender === 'male' 
                    ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                    : 'bg-pink-100 text-pink-800 border border-pink-200'
                }`}>
                  {student.gender === 'male' ? 'Male' : 'Female'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-center space-x-3">
                <button
                  onClick={() => onEdit(student)}
                  className="text-white bg-amber-500 hover:bg-amber-600 px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(student._id)}
                  className="text-white bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}