import { ActivityIndicator, Pressable, Text, View } from "react-native";

interface MapFilterBarProps {
    onlyMine: boolean;
    onToggleFilter: () => void;
    isLoading: boolean;
}

export function MapFilterBar({
    onlyMine,
    onToggleFilter,
    isLoading,
}: MapFilterBarProps) {
    return (
        <View className="absolute top-14 left-4 right-4 flex-row justify-between items-center">
            <Pressable
                onPress={onToggleFilter}
                className="bg-white px-4 py-2.5 rounded-full shadow-md border border-gray-200"
            >
                <Text className="font-semibold text-gray-800">
                    {onlyMine ? "Mostrando: Solo míos" : "Mostrando: Todos"}
                </Text>
            </Pressable>

            {isLoading && (
                <View className="bg-white p-2 rounded-full shadow-md">
                    <ActivityIndicator size="small" color="#2563EB" />
                </View>
            )}
        </View>
    );
}
