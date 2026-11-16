// 1. Mengubah Nama Kampus/Kantor Menjadi Koordinat (Geocoding)
export async function getCoordinates(locationName) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationName)}`
    );
    const data = await response.json();
    
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lon: parseFloat(data[0].lon),
        displayName: data[0].display_name
      };
    }
    return null;
  } catch (error) {
    console.error('Gagal mengambil koordinat:', error);
    return null;
  }
}

// 2. Rumus Haversine untuk Menghitung Jarak Antara 2 Titik Koordinat (dalam KM)
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Jari-jari bumi dalam Kilometer
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
      
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Hasil akhir dalam Kilometer
}