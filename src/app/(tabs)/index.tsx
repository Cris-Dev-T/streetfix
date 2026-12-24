import { LocationPermissionView } from "@/components/map/LocationPermissionView";
import { MapFilterBar } from "@/components/map/MapFilterBar";
import { PotholeMap } from "@/components/map/PotholeMap";
import { ProximityAlertBanner } from "@/components/map/ProximityAlertBanner";
import { useUserLocation } from "@/hooks/useUserLocation";
import { useReportsStore } from "@/store/reports-store";
import { useAuth, useUser } from "@clerk/expo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";


export default function MapScreen() {
    const { user } = useUser();
    const router = useRouter();
    const { reports, isLoading, fetchReports } = useReportsStore();
    const { hasPermission, userCoords, region, setRegion, requestLocation } = useUserLocation();
    const { getToken } = useAuth();

    const [onlyMine, setOnlyMine] = useState(false);

    useEffect(() => {
        if (!user?.id) return;

        const loadReports = async () => {
            const token = await getToken();
            await fetchReports(token);
        };

        loadReports();
    }, [user?.id]);

    // 1. Mientras revisa el permiso por primera vez
    if (hasPermission === null) {
        return (
            <View className="flex-1 items-center justify-center bg-white">
                <ActivityIndicator size="large" color="#2563EB" />
            </View>
        );
    }

    // 2. Si no tiene permiso, mostramos la pantalla con el botón
    if (!hasPermission) {
        return <LocationPermissionView onRequestPermission={requestLocation} />;
    }

    // 3. Si ya tiene permiso, mostramos el mapa
    const visibleReports = onlyMine
        ? reports.filter((r) => r.userId === user?.id)
        : reports;

    return (
        <View className="flex-1">

            <ProximityAlertBanner
                userCoords={userCoords}
                reports={visibleReports}
                onPressReport={(id) => router.push(`./report/${id}`)}
            />

            <PotholeMap
                region={region}
                onRegionChange={setRegion}
                reports={visibleReports}
                onSelectReport={(id) => router.push(`./report/${id}`)}
            />

            <MapFilterBar
                onlyMine={onlyMine}
                onToggleFilter={() => setOnlyMine(!onlyMine)}
                isLoading={isLoading}
            />
        </View>
    );
}
