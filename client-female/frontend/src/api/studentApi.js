const BASE_URL = "http://localhost:7001/api/students"; 

export async function getFemaleStudents() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Gagal mengambil data siswa perempuan");
  return res.json();
}