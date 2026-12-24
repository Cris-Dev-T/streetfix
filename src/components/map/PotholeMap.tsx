import { MapPlace, PlaceStatus } from "@/lib/server/db/schema";
import MapView, { Marker, PROVIDER_GOOGLE, Region } from "react-native-maps";

const STATUS_COLOR: Record<PlaceStatus, string> = {
    pending: "#EF4444",    // Rojo
    in_review: "#F59E0B",  // Amarillo/Naranja
    resolved: "#10B981",   // Verde
};

interface PotholeMapProps {
    region: Region;
    onRegionChange: (region: Region) => void;
    reports: MapPlace[];
    onSelectReport: (id: string) => void;
}

export function PotholeMap({
    region,
    onRegionChange,
    reports,
    onSelectReport,
}: PotholeMapProps) {
    return (
        <MapView
            style={{ flex: 1 }}
            provider={PROVIDER_GOOGLE}
            region={region}
            onRegionChangeComplete={onRegionChange}
            showsUserLocation
            showsMyLocationButton
        >
            {reports.map((item) => (
                <Marker
                    key={item.id}
                    coordinate={{
                        latitude: item.latitud,
                        longitude: item.longitud,
                    }}
                    title={item.title}
                    description={item.description}
                    pinColor={STATUS_COLOR[item.status]}
                    onCalloutPress={() => onSelectReport(item.id)}
                />
            ))}
        </MapView>
    );
}
