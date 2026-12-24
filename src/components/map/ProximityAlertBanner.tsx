import { getDistanceInMeters } from "@/lib/geo";
import { MapPlace } from "@/lib/server/db/schema";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, Vibration, View } from "react-native";
import { Coords } from "../../hooks/useUserLocation";

interface ProximityAlertBannerProps {
    userCoords: Coords | null;
    reports: MapPlace[];
    onPressReport: (id: string) => void;
    radiusMeters?: number;
}

export function ProximityAlertBanner({
    userCoords,
    reports,
    onPressReport,
    radiusMeters = 100,
}: ProximityAlertBannerProps) {
    // Guardamos IDs de baches por los que ya vibró en esta sesión para no repetir vibración
    const alertedIdsRef = useRef<Set<string>>(new Set());
    const [dismissedId, setDismissedId] = useState<string | null>(null);

    // Buscamos el bache activo más cercano dentro de los 100 metros
    const nearbyPothole = useMemo(() => {
        if (!userCoords) return null;

        let closest: { report: MapPlace; distance: number } | null = null;

        for (const report of reports) {
            if (report.status === "resolved") continue;

            const distance = getDistanceInMeters(
                userCoords.latitude,
                userCoords.longitude,
                report.latitud,
                report.longitud
            );

            if (distance <= radiusMeters) {
                if (!closest || distance < closest.distance) {
                    closest = { report, distance };
                }
            }
        }

        return closest;
    }, [userCoords, reports, radiusMeters]);

    useEffect(() => {
        if (!nearbyPothole) return;

        const { id } = nearbyPothole.report;
        if (!alertedIdsRef.current.has(id)) {
            alertedIdsRef.current.add(id);
            setDismissedId(null);
            // Vibración doble de advertencia (300ms vibra, 150ms pausa, 300ms vibra)
            Vibration.vibrate([0, 300, 150, 300]);
        }
    }, [nearbyPothole?.report.id]);

    if (!nearbyPothole || nearbyPothole.report.id === dismissedId) {
        return null;
    }

    const { report, distance } = nearbyPothole;

    return (
        <Pressable
            onPress={() => onPressReport(report.id)}
            className="absolute top-14 left-4 right-4 z-50 bg-red-600 rounded-2xl p-4 flex-row items-center shadow-lg border border-red-400 active:bg-red-700"
        >
            <View className="w-11 h-11 rounded-full bg-white/20 items-center justify-center mr-3">
                <FontAwesome6 name="triangle-exclamation" size={20} color="#FFFFFF" iconStyle="solid" />
            </View>

            <View className="flex-1 mr-2">
                <Text className="text-xs font-extrabold uppercase tracking-wider text-amber-200">
                    ¡Precaución! Bache a {distance} m
                </Text>
                <Text className="text-base font-bold text-white" numberOfLines={1}>
                    {report.title}
                </Text>
            </View>

            <Pressable
                onPress={(e) => {
                    e.stopPropagation();
                    setDismissedId(report.id);
                }}
                hitSlop={10}
                className="w-8 h-8 rounded-full bg-black/20 items-center justify-center"
            >
                <FontAwesome6 name="xmark" size={14} color="#FFFFFF" iconStyle="solid" />
            </Pressable>
        </Pressable>
    );
}
