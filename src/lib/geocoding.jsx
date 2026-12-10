// 1. Mengubah Nama Kampus/Kantor/Alamat Menjadi Koordinat (Geocoding)
export async function getCoordinates(locationName) {
  if (!locationName || typeof locationName !== 'string' || !locationName.trim()) {
    return null;
  }

  try {
    const query = encodeURIComponent(locationName.trim());
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=id&q=${query}`,
      {
        headers: {
          'User-Agent': 'KosGoApp/1.0 (admin@kosgo.local)',
          Accept: 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      console.error('Nominatim merespons error:', response.status, response.statusText);
      return null;
    }

    const data = await response.json();

    if (Array.isArray(data) && data.length > 0) {
      const lat = Number.parseFloat(data[0].lat);
      const lon = Number.parseFloat(data[0].lon);

      if (Number.isFinite(lat) && Number.isFinite(lon)) {
        return {
          lat,
          lon,
          displayName: data[0].display_name,
        };
      }
    }

    return null;
  } catch (error) {
    console.error('Gagal mengambil koordinat:', error);
    return null;
  }
}

// 2. Rumus Haversine untuk Menghitung Jarak Antara 2 Titik Koordinat (dalam KM)
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const nLat1 = Number(lat1);
  const nLon1 = Number(lon1);
  const nLat2 = Number(lat2);
  const nLon2 = Number(lon2);

  if (
    !Number.isFinite(nLat1) ||
    !Number.isFinite(nLon1) ||
    !Number.isFinite(nLat2) ||
    !Number.isFinite(nLon2)
  ) {
    return null;
  }

  const R = 6371; // Jari-jari bumi dalam Kilometer
  const dLat = ((nLat2 - nLat1) * Math.PI) / 180;
  const dLon = ((nLon2 - nLon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((nLat1 * Math.PI) / 180) *
      Math.cos((nLat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Hasil akhir dalam Kilometer
}