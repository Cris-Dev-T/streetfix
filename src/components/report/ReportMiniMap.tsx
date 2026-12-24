import { PlaceStatus } from "@/lib/server/db/schema";
import { Text, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

const STATUS_COLOR: Record<PlaceStatus, string> = {
    pending: "#EF4444",
    in_review: "#F59E0B",
    resolved: "#10B981",
};

interface ReportMiniMapProps {
    latitude: number;
    longitude: number;
    status: PlaceStatus;
}

export function ReportMiniMap({ latitude, longitude, status }: ReportMiniMapProps) {
    return (
        <View className="mb-6">
            <Text className="text-base font-semibold text-gray-800 mb-2">
                Ubicación del reporte
            </Text>
            <View className="h-44 rounded-2xl overflow-hidden border border-gray-200">
                <MapView
                    style={{ flex: 1 }}
                    provider={PROVIDER_GOOGLE}
                    initialRegion={{
                        latitude,
                        longitude,
                        latitudeDelta: 0.004,
                        longitudeDelta: 0.004,
                    }}
                    scrollEnabled={false}
                    zoomEnabled={false}
                >
                    <Marker
                        coordinate={{ latitude, longitude }}
                        pinColor={STATUS_COLOR[status]}
                    />
                </MapView>
            </View>
        </View>
    );
}
