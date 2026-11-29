/**
 * Confirmaciones de los 15 de Helena → Google Sheet
 *
 * Pegá este archivo en tu planilla (Extensiones → Apps Script) y publicalo como
 * aplicación web (ver "Confirmaciones" en el README). Cada respuesta del
 * formulario de la invitación se agrega como una fila nueva.
 */

var COLUMNAS = ["Fecha y hora", "Nombre", "Asiste", "Personas", "Restricciones", "Canción"];
var MAX_LARGO = 200;

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(COLUMNAS);
      hoja.setFrozenRows(1);
    }

    var p = (e && e.parameter) || {};
    hoja.appendRow([
      new Date(),
      limpiar(p.nombre),
      limpiar(p.asistencia),
      Number(p.personas) || 0,
      limpiar(p.restricciones),
      limpiar(p.cancion),
    ]);

    return respuesta({ ok: true });
  } catch (err) {
    return respuesta({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Para probar que la aplicación web está publicada: abrí la URL en el navegador.
function doGet() {
  return respuesta({ ok: true, mensaje: "La planilla de confirmaciones está lista." });
}

// Recorta el texto y evita que la planilla lo interprete como fórmula.
function limpiar(valor) {
  var texto = String(valor || "").trim().slice(0, MAX_LARGO);
  return /^[=+\-@]/.test(texto) ? "'" + texto : texto;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
