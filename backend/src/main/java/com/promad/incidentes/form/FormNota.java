package com.promad.incidentes.form;

import lombok.Data;

/**
 * Form for adding a note to an existing incident.
 * Used by the POST /incidentes/notas endpoint (to be implemented by the candidate).
 */
@Data
public class FormNota {
    private String uuid;
    private String idOrganizacion;
    private String nota;
    private String creadoPor;
}
