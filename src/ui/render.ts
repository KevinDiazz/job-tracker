import type { JobApplication } from "../models/model";
export function renderApplications(applications: JobApplication[]) {
  const container = document.querySelector("#job-aplication");

  if (!container) return;
  if (applications.length) {
    container.innerHTML = applications
      .map(
        (app) => `
            <div class="card-job" data.id="${app.id}">
        <div>
          <span class="titleCard">Empresa</span>
          <p>${app.empresa}</p>
          <span class="titleCard">Puesto</span>
          <p>${app.puesto}</p>
          <span class="titleCard">Estado</span>
          <p>${app.estado}</p>
        </div>
        <div class="container-updated">
          <select class="status-select" data-id="${app.id}">
            <option value=""></option>
            <option value="aplicado">Aplicado</option>
            <option value="entrevista">Entrevista</option>
            <option value="pendiente">Pendiente</option>
            <option value="rechazado">Rechazado</option>
          </select>
          <div>
          <button class="delete-btn"
        data-id="${app.id}">Eliminar</button></div>
        </div>
      </div>
      `
      )
      .join("");
  } else {
    container.innerHTML =  `
     <div id="noJobs">
        <div class="card-job">
        <p>No hay Candidaturas Activas</p>
        </div>
      </div>`
  }
}
