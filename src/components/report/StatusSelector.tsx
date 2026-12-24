import { PlaceStatus } from "@/lib/server/db/schema";
import { Pressable, Text, View } from "react-native";

const STATUS_OPTIONS: { value: PlaceStatus; label: string; activeBg: string }[] = [
    { value: "pending", label: "Pendiente", activeBg: "bg-red-600 border-red-600" },
    { value: "in_review", label: "En revisión", activeBg: "bg-amber-500 border-amber-500" },
    { value: "resolved", label: "Reparado", activeBg: "bg-emerald-600 border-emerald-600" },
];

interface StatusSelectorProps {
    currentStatus: PlaceStatus;
    onSelectStatus: (status: PlaceStatus) => void;
    disabled?: boolean;
}

export function StatusSelector({
    currentStatus,
    onSelectStatus,
    disabled,
}: StatusSelectorProps) {
    return (
        <View className="mb-6">
            <Text className="text-base font-semibold text-gray-800 mb-3">
                Estado del reporte
            </Text>

            <View className="flex-row gap-2">
                {STATUS_OPTIONS.map((option) => {
                    const isSelected = currentStatus === option.value;
                    return (
                        <Pressable
                            key={option.value}
                            disabled={disabled || isSelected}
                            onPress={() => onSelectStatus(option.value)}
                            className={`flex-1 py-3 rounded-xl border items-center ${isSelected ? option.activeBg : "bg-gray-50 border-gray-200"
                                }`}
                        >
                            <Text
                                className={`text-sm font-bold ${isSelected ? "text-white" : "text-gray-700"
                                    }`}
                            >
                                {option.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}
