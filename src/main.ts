import type { Status } from "./models/model";
import type { JobApplication } from "./models/model";
import { inicializateStorage } from "./helpers/helpers";
import { renderApplications } from "./ui/render";
import { validateForm } from "./helpers/helpers";
import { deleteJob, updateJob, searchJob } from "./helpers/helpers";
let valueForm: JobApplication = {
  id: 0,
  empresa: "",
  estado: "aplicado",
  puesto: "",
};
let form = document.querySelector("#formJobs");
let buscador = document.querySelector("#buscar");
inicializateStorage();
const dataJson = JSON.parse(localStorage.getItem("jobs")!);
if (dataJson.length) {
  renderApplications(dataJson);
}
form?.addEventListener("input", (e: Event) => {
  const element = e.target as HTMLInputElement;
  switch (element.name) {
    case "companiName":
      valueForm.empresa = element.value;
      console.log(valueForm);
      break;
    case "companiPuesto":
      valueForm.puesto = element.value;
      break;
    case "companiEstado":
      valueForm.estado = element.value as Status;
      break;
    default:
      break;
  }
});

form?.addEventListener("submit", (e: Event) => {
  e.preventDefault();
  const isReady = validateForm(valueForm);
  if (isReady) {
    const dataStorage = localStorage.getItem("jobs");
    if (!dataStorage) {
      return;
    } else {
      const data = JSON.parse(dataStorage) as JobApplication[];
      valueForm.id = Date.now();
      data.push(valueForm);
      localStorage.setItem("jobs", JSON.stringify(data));
      renderApplications(data);
    }
  }
});

const container = document.querySelector("#job-aplication");

container?.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;

  if (target.matches(".delete-btn")) {
    const id = target.dataset.id;
    const data = deleteJob(Number(id));
    renderApplications(data);
  }
});

container?.addEventListener("input", (e) => {
  const target = e.target as HTMLSelectElement;

  if (target.value) {
    const id = target.dataset.id;
    const data = updateJob(Number(id), target.value as Status);
    renderApplications(data);
  }
});

buscador?.addEventListener("input", (e: Event) => {
  const target = e.target as HTMLInputElement;
  const data = searchJob(target.value);
  renderApplications(data);
});
