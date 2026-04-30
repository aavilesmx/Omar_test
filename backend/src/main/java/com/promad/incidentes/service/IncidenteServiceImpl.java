package com.promad.incidentes.service;

import com.promad.incidentes.dto.IncidenteDTO;
import com.promad.incidentes.dto.PrefolioDTO;
import com.promad.incidentes.exception.IncidenteException;
import com.promad.incidentes.form.FormConsultaIncidente;
import com.promad.incidentes.form.FormNota;
import com.promad.incidentes.form.FormPrefolio;
import com.promad.incidentes.repository.MockIncidenteRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class IncidenteServiceImpl implements IncidenteService {

    private static final Logger logger = LoggerFactory.getLogger(IncidenteServiceImpl.class);

    @Autowired
    private MockIncidenteRepository mockRepository;

    // ──────────────────────────────────────────────────────────────────────────
    // consultarIncidente
    // ──────────────────────────────────────────────────────────────────────────

    @Override
    public Mono<IncidenteDTO> consultarIncidente(FormConsultaIncidente form) {
        logger.info("Consultando incidente: uuid={}, org={}", form.getUuid(), form.getIdOrganizacion());

        IncidenteDTO incidente;
        try {
            incidente = mockRepository.findByUuidAndOrg(
                    form.getUuid(), form.getIdOrganizacion()
            );
        } catch (Exception e) {
            throw new IncidenteException("Error al consultar el incidente", e);
        }

        // Si el insidente trae datos regresa un NULO !!! 

        if (incidente == null) {
            return Mono.empty();
        }

        /* 
        if (incidente != null) {
            return Mono.empty();
        }
        */
        return Mono.just(incidente);
    }

    // ──────────────────────────────────────────────────────────────────────────
    // generarPrefolio
    // ──────────────────────────────────────────────────────────────────────────

    @Override
    public Mono<PrefolioDTO> generarPrefolio(FormPrefolio form) {
        logger.info("Generando prefolio: uuid={}, idOrigen={}", form.getUuid(), form.getIdOrigen());

        PrefolioDTO prefolio;
        try {
            prefolio = mockRepository.createPrefolio(
                    form.getUuid(),
                    form.getIdOrigen() ,  
                    form.getCreadoPor()

            );
        } catch (Exception e) {
            throw new IncidenteException("Error al generar el prefolio", e);
        }

        if (prefolio == null) {
            return Mono.empty();
        }
        return Mono.just(prefolio);
    }

    // ──────────────────────────────────────────────────────────────────────────
    // agregarNota  — TO BE IMPLEMENTED BY THE CANDIDATE
    // ──────────────────────────────────────────────────────────────────────────

    @Override
    public Mono<IncidenteDTO> agregarNota(FormNota form) {
        logger.info("Agregando nota: uuid={}, idOrganizacion={}", form.getUuid(), form.getIdOrganizacion());

        IncidenteDTO incidenteActualizado;
        try {
            incidenteActualizado = mockRepository.addNota(
                    form.getUuid(),
                    form.getIdOrganizacion(),
                    form.getNota(),
                    form.getCreadoPor()
            );
        } catch (Exception e) {
            throw new IncidenteException("Error al agregar la nota al incidente", e);
        }

        if (incidenteActualizado == null) {
            return Mono.empty();
        }
        return Mono.just(incidenteActualizado);
        

    }
}
