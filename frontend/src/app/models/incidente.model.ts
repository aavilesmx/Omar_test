export interface NotaDTO {
  id: number;
  texto: string;
  creadoPor: string;
  fechaCreacion: string;
}

export interface IncidenteDTO {
  id: number;
  uuid: string;
  folio: string;
  motivo: string;
  estado: string;
  prioridad: string;
  direccion: string;
  creadoPor: string;
  fechaCreacion: string;
  idOrganizacion: string;
  notas: NotaDTO[];
}

export interface PrefolioDTO {
  prefolio: string;
  uuid: string;
  idOrigen: number;
  creadoPor: string;
  fechaCreacion: string;
}

export interface FormConsultaIncidente {
  uuid: string;
  idOrganizacion: string;
}

export interface FormNota {
  uuid: string;
  idOrganizacion: string;
  nota: string;
  creadoPor: string;
}
