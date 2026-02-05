const { parseCoordinates } = require('../src/utils');

describe('parseCoordinates', () => {
  test('parses "51.50851, -0.12572" with space', () => {
    const result = parseCoordinates('51.50851, -0.12572'); 
    expect(result).toEqual({ lat: 51.50851, lng: -0.12572 });
  });

  test('parses "51.50851,-0.12572" without space', () => {
    const result = parseCoordinates('51.50851,-0.12572');
    expect(result).toEqual({ lat: 51.50851, lng: -0.12572 });
  });

  test('parses "[51.50851, -0.12572]" with brackets', () => {
    const result = parseCoordinates('[51.50851, -0.12572]'); 
    expect(result).toEqual({ lat: 51.50851, lng: -0.12572 });
  });

  test('throws on invalid format', () => {
    expect(() => parseCoordinates('invalid')).toThrow();
    expect(() => parseCoordinates('10,20,30')).toThrow();
    expect(() => parseCoordinates('abc,def')).toThrow();
    expect(() => parseCoordinates('100,0')).toThrow();
  });
});