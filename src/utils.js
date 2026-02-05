/**
 * Парсит строку координат в объект { lat, lng }
 * Поддерживаемые форматы:
 * - "51.50851, −0.12572"
 * - "51.50851,-0.12572"
 * - "[51.50851, −0.12572]"
 *
 * @param {string} input
 * @returns {{ lat: number, lng: number }}
 * @throws {Error} 
 */
function parseCoordinates(input) {
    if (!input || typeof input !== 'string') {
      throw new Error('Input must be a non-empty string');
    }
  
    let cleaned = input.trim().replace(/^\[|\]$/g, '').trim();
  
    const parts = cleaned.split(',').map(p => p.trim());
  
    if (parts.length !== 2) {
      throw new Error('Expected exactly two coordinates separated by comma');
    }
  
    const latStr = parts[0];
    const lngStr = parts[1];
  
    const lat = parseFloat(latStr);
    const lng = parseFloat(lngStr);
  
    if (isNaN(lat) || isNaN(lng)) {
      throw new Error('Latitude and longitude must be valid numbers');
    }
  
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      throw new Error('Latitude must be between -90 and 90, longitude between -180 and 180');
    }
  
    return { lat, lng };
  }
  module.exports = { parseCoordinates };