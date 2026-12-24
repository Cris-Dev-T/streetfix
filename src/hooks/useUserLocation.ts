import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Region } from "react-native-maps";

export interface Coords {
    latitude: number;
    longitude: number;
}

export function useUserLocation() {
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [userCoords, setUserCoords] = useState<Coords | null>(null);
    const [region, setRegion] = useState<Region>({
        latitude: 19.5386,
        longitude: -99.1951,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
    });

    const requestLocation = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        const granted = status === "granted";
        setHasPermission(granted);

        if (!granted) return;

        const current = await Location.getCurrentPositionAsync({});
        const coords = {
            latitude: current.coords.latitude,
            longitude: current.coords.longitude,
        };

        setUserCoords(coords);
        setRegion((prev) => ({
            ...prev,
            latitude: coords.latitude,
            longitude: coords.longitude,
        }));
    };

    useEffect(() => {
        requestLocation();
    }, []);

    // Escucha el movimiento del usuario en tiempo real (cada 3s o 5 metros)
    useEffect(() => {
        if (!hasPermission) return;

        let subscription: Location.LocationSubscription | null = null;

        const startWatching = async () => {
            subscription = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.High,
                    timeInterval: 3000,
                    distanceInterval: 5,
                },
                (location) => {
                    setUserCoords({
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                    });
                }
            );
        };

        startWatching();

        return () => {
            subscription?.remove();
        };
    }, [hasPermission]);

    return {
        hasPermission,
        userCoords,
        region,
        setRegion,
        requestLocation,
    };
}
