# Monitor Estado Tech Peru

Web simple en HTML, CSS y JavaScript para monitorear oportunidades de negocio del Estado peruano orientadas a startups de software.

## Funcionalidades

- Dashboard con oportunidades de ejemplo.
- Filtros por tipo de software, region, presupuesto y texto libre.
- Alertas visuales para oportunidades nuevas.
- Metricas de cantidad, presupuesto promedio y cierres proximos.
- Reportes basicos por tipo de software.
- Exportacion CSV.
- Enlace al portal oficial de gob.pe.

## Ejecutar localmente

Abre `index.html` directamente en el navegador o ejecuta un servidor estatico:

```powershell
python -m http.server 8080
```

Luego visita:

```text
http://localhost:8080
```

## Conectar datos reales

En `app.js`, reemplaza la funcion `refreshOpportunities()` por una llamada a un backend, funcion serverless o API propia que haga scraping del modulo OECE/SEACE.

La fuente oficial referencial es:

https://www.gob.pe/703-acceder-a-oportunidades-de-negocio-con-el-estado
