import { getCloudinaryUrl } from "@/lib/cloudinary";
import { MapPlace, PlaceStatus } from "@/lib/server/db/schema";
import { Image, Pressable, Text, View } from "react-native";

const STATUS_BADGE: Record<PlaceStatus, { label: string; bg: string; text: string }> = {
    pending: { label: "Pendiente", bg: "bg-red-100", text: "text-red-700" },
    in_review: { label: "En revisión", bg: "bg-amber-100", text: "text-amber-700" },
    resolved: { label: "Reparado", bg: "bg-emerald-100", text: "text-emerald-700" },
};

interface ReportCardProps {
    report: MapPlace;
    onPress: () => void;
}

export function ReportCard({ report, onPress }: ReportCardProps) {
    const badge = STATUS_BADGE[report.status];
    const date = new Date(report.createdAt).toLocaleDateString("es-MX", {
        day: "numeric",
        month: "short",
    });

    return (
        <Pressable
            onPress={onPress}
            className="flex-row bg-white border border-gray-200 rounded-2xl p-3 mb-3 items-center gap-3.5 active:bg-gray-50"
        >
            <Image
                source={{ uri: getCloudinaryUrl(report.imageUrl) }}
                className="w-20 h-20 rounded-xl bg-gray-200"
                resizeMode="cover"
            />

            <View className="flex-1">
                <View className="flex-row items-center justify-between mb-1">
                    <View className={`px-2.5 py-0.5 rounded-full ${badge.bg}`}>
                        <Text className={`text-xs font-bold ${badge.text}`}>{badge.label}</Text>
                    </View>
                    <Text className="text-xs text-gray-400">{date}</Text>
                </View>

                <Text className="text-base font-bold text-gray-900" numberOfLines={1}>
                    {report.title}
                </Text>

                <Text className="text-sm text-gray-500 mt-0.5" numberOfLines={2}>
                    {report.description}
                </Text>
            </View>
        </Pressable>
    );
}
