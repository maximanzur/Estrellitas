document.addEventListener("DOMContentLoaded", async () => {
  const res = await fetch("sorteos.json");
  const sorteos = await res.json();
  const tablaContainer = document.getElementById("tabla-container");

  // CORRECCIÓN FUNCIONAL: Obtener fecha local sin compensación UTC
  const fechaActual = new Date();
  const year = fechaActual.getFullYear();
  const month = String(fechaActual.getMonth() + 1).padStart(2, '0');
  const day = String(fechaActual.getDate()).padStart(2, '0');
  
  // Fecha de hoy en formato YYYY-MM-DD
  const hoy = `${year}-${month}-${day}`;

  // Filtrar sorteos hasta hoy
  const sorteosMostrados = sorteos.filter(s => s.fecha <= hoy);

  // Ordenar por fecha descendente (más reciente primero)
  sorteosMostrados.sort((a, b) => b.fecha.localeCompare(a.fecha));

  // 1. ACTUALIZAR TÍTULO H1 Y EL TÍTULO DE LA PÁGINA
  if (sorteosMostrados.length > 0) {
    const fechaMasRecienteStr = sorteosMostrados[0].fecha;
    const [mesYear, mesMonth, mesDay] = fechaMasRecienteStr.split("-");
    
    // Crear objeto Date para obtener el nombre del mes en español
    const fecha = new Date(mesYear, mesMonth - 1, mesDay);
    let mesTexto = fecha.toLocaleDateString('es-ES', { month: 'long' });
    
    // Capitalizar la primera letra
    mesTexto = mesTexto.charAt(0).toUpperCase() + mesTexto.slice(1);
    
    const mesAnoTexto = `${mesTexto} de ${mesYear}`;
    
    // **ACTUALIZAR H1 CON EL MES Y AÑO SOLICITADO**
    const tituloSpan = document.getElementById("titulo-mes-ano");
    if (tituloSpan) {
        tituloSpan.textContent = mesAnoTexto;
    }
    
    // Actualizar el título de la pestaña del navegador
    document.title = `Tarjeta Premier | Resultados de ${mesTexto}`;
  }


  if (sorteosMostrados.length === 0) {
    tablaContainer.innerHTML = "<p>No hay sorteos disponibles aún.</p>";
    return;
  }

  // Crear tabla
  let html = `
    <table>
      <thead>
        <tr>
          <th>Fecha del Sorteo</th>
          <th>Números del Día</th> </tr>
      </thead>
      <tbody>
  `;

  sorteosMostrados.forEach(s => {
    const [sYear, sMonth, sDay] = s.fecha.split("-");
    // Usar "es-AR" para el formato de fecha local
    const fecha = new Date(sYear, sMonth - 1, sDay).toLocaleDateString("es-AR"); 
    const nums = s.numeros.map(n => `<span>${n}</span>`).join(" ");
    html += `
      <tr>
        <td>${fecha}</td>
        <td class="nums">${nums}</td>
      </tr>
    `;
  });

  html += "</tbody></table>";
  tablaContainer.innerHTML = html;
});