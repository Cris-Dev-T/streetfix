import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { Linking, Pressable, Text, View } from "react-native";

interface LocationPermissionViewProps {
    onRequestPermission: () => void;
}

export function LocationPermissionView({
    onRequestPermission,
}: LocationPermissionViewProps) {
    return (
        <View className="flex-1 items-center justify-center bg-white px-8">
            <View className="w-20 h-20 rounded-full bg-blue-100 items-center justify-center mb-6">
                <FontAwesome6 name="location-dot" size={34} color="#2563EB" iconStyle="solid" />
            </View>

            <Text className="text-2xl font-bold text-gray-900 text-center mb-3">
                Necesitamos tu ubicación
            </Text>

            <Text className="text-base text-gray-600 text-center mb-8 leading-6">
                Para mostrarte los baches cercanos y ubicar tus reportes en el mapa,
                habilita el acceso a tu GPS.
            </Text>

            <Pressable
                onPress={onRequestPermission}
                className="w-full bg-blue-600 py-4 rounded-2xl items-center mb-3 active:bg-blue-700"
            >
                <Text className="text-white font-semibold text-base">
                    Permitir ubicación
                </Text>
            </Pressable>

            <Pressable
                onPress={() => Linking.openSettings()}
                className="py-2 px-4"
            >
                <Text className="text-sm text-gray-500 underline">
                    Abrir ajustes del teléfono
                </Text>
            </Pressable>
        </View>
    );
}
