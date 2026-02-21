// Sesuaikan port dengan file .env backend Client Male kamu
const BASE_URL = "http://localhost:6001/api/students"; 

export async function getMaleStudents() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Gagal mengambil data siswa laki-laki");
  return res.json();
}