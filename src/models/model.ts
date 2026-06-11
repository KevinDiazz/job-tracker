export interface JobApplication {
  id: number;
  empresa: string;
  puesto: string;
  estado: Status;
}

export type Status = "aplicado" | "entrevista" | "pendiente" | "rechazado";
