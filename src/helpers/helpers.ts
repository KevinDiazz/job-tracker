import type { JobApplication, Status } from "../models/model";
export function validateForm(valueForm: JobApplication): boolean {
  return Boolean(
    valueForm.empresa.trim() &&
    valueForm.estado.trim() &&
    valueForm.puesto.trim(),
  );
}

export function inicializateStorage(): void {
  let arr = [] as JobApplication[];
  let data = localStorage.getItem("jobs");
  if (data) return;
  localStorage.setItem("jobs", JSON.stringify(arr));
}

export function deleteJob(id: number): JobApplication[] {
  let data = JSON.parse(localStorage.getItem("jobs")!) as JobApplication[];
  const newData = data.filter((job) => {
    return job.id !== id;
  });
  localStorage.setItem("jobs", JSON.stringify(newData));
  console.log(newData);
  return newData;
}

export function updateJob(id: number, status: Status): JobApplication[] {
  const dataStorage = localStorage.getItem("jobs");
  const data = JSON.parse(dataStorage!) as JobApplication[];
  const newData = data.map((job) =>
    job.id === id ? { ...job, estado: status } : job,
  );
  localStorage.setItem("jobs", JSON.stringify(newData));
  return newData;
}

export function searchJob(nombre: string): JobApplication[] {
  const dataStorage = localStorage.getItem("jobs");
  const data = JSON.parse(dataStorage!) as JobApplication[];
  const newData = data.filter((job) =>
    job.empresa.toLowerCase().startsWith(nombre.toLowerCase()),
  );
  console.log(newData.length)
  if (newData.length) {
    return newData;
  } else {
    console.log("devuelvo")
    return [];
  }
}
