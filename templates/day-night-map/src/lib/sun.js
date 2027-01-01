const RAD = Math.PI / 180;
const wrap = (degrees) => ((((degrees + 180) % 360) + 360) % 360) - 180;

/** Where the sun is overhead at `instant`: its declination (latitude) and longitude, in degrees. Good to a fraction of a degree. */
export function subsolarPoint(instant) {
  const days = instant / 86400000 - 10957.5; // since 2000-01-01 12:00 UTC
  const anomaly = (357.529 + 0.98560028 * days) * RAD;
  const mean = 280.459 + 0.98564736 * days;
  const ecliptic = (mean + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * RAD;
  const tilt = (23.439 - 0.00000036 * days) * RAD;
  const ascension = Math.atan2(Math.cos(tilt) * Math.sin(ecliptic), Math.cos(ecliptic)) / RAD;
  const sidereal = (18.697374558 + 24.06570982441908 * days) * 15;
  return {
    latitude: Math.asin(Math.sin(tilt) * Math.sin(ecliptic)) / RAD,
    longitude: wrap(ascension - sidereal),
  };
}

export function isDaylight(sun, latitude, longitude) {
  const lat = latitude * RAD;
  const dec = sun.latitude * RAD;
  return Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos((longitude - sun.longitude) * RAD) > 0;
}

/**
 * The night side as an SVG path over a map `x = longitude + 180`, `y = top - latitude`. It runs past the map's edges, so a stroke along it only
 * shows on the line between day and night. At the equinoxes that line is nearly vertical: the declination is kept off zero.
 */
export function nightPath(sun, top, bottom) {
  const south = sun.latitude < 0;
  const dec = (south ? Math.min(sun.latitude, -0.1) : Math.max(sun.latitude, 0.1)) * RAD;
  const points = [];
  for (let longitude = -192; longitude <= 192; longitude += 4) {
    const latitude = Math.atan(-Math.cos((longitude - sun.longitude) * RAD) / Math.tan(dec)) / RAD;
    points.push(`${longitude + 180} ${(top - latitude).toFixed(1)}`);
  }
  // the pole that is dark: the north one while the sun is south of the equator
  const edge = south ? -20 : top - bottom + 20;
  return `M${points.join('L')}L372 ${edge}L-12 ${edge}Z`;
}
