import { ReportDetailHeader } from "@/components/report/ReportDetailHeader";
import { ReportMiniMap } from "@/components/report/ReportMiniMap";
import { PlaceStatus } from "@/lib/server/db/schema";
import { useReportsStore } from "@/store/reports-store";
import { useAuth, useUser } from "@clerk/expo";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, Text, View } from "react-native";
import { StatusSelector } from "../../components/report/StatusSelector";

export default function ReportDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { user } = useUser();
    const { getToken } = useAuth();
    const router = useRouter();
    const { reports, updateReport, deleteReport } = useReportsStore();

    const [isUpdating, setIsUpdating] = useState(false);
    const report = reports.find((r) => r.id === id);

    if (!report) {
        return (
            <View className="flex-1 items-center justify-center bg-white px-6">
                <Text className="text-lg font-semibold text-gray-700 mb-4">
                    No se encontró este reporte
                </Text>
                <Pressable onPress={() => router.back()} className="bg-blue-600 px-6 py-3 rounded-xl">
                    <Text className="text-white font-semibold text-base">Volver al mapa</Text>
                </Pressable>
            </View>
        );
    }

    const isOwner = report.userId === user?.id;
    const formattedDate = new Date(report.createdAt).toLocaleDateString("es-MX", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const handleStatusChange = async (newStatus: PlaceStatus) => {
        setIsUpdating(true);
        const token = await getToken();
        const ok = await updateReport(report.id, { status: newStatus }, token);
        setIsUpdating(false);
        if (!ok) Alert.alert("Error", "No se pudo actualizar el estado.");
    };

    const handleDelete = () => {
        Alert.alert("Eliminar reporte", "¿Seguro que quieres borrar este bache del mapa?", [
            { text: "Cancelar", style: "cancel" },
            {
                text: "Eliminar",
                style: "destructive",
                onPress: async () => {
                    setIsUpdating(true);
                    const token = await getToken();
                    const ok = await deleteReport(report.id, token);
                    setIsUpdating(false);
                    if (ok) router.back();
                    else Alert.alert("Error", "No se pudo eliminar el reporte.");
                },
            },
        ]);
    };

    return (
        <ScrollView className="flex-1 bg-white" contentContainerClassName="pb-16" showsVerticalScrollIndicator={false}>
            <ReportDetailHeader imageUrl={report.imageUrl} onBack={() => router.back()} />

            <View className="px-5 pt-6">
                <View className="flex-row items-center justify-between mb-2">
                    <View className="bg-blue-50 px-3 py-1 rounded-full">
                        <Text className="text-xs font-bold text-blue-700">
                            {isOwner ? "Tu reporte" : "Compartido por amigo"}
                        </Text>
                    </View>
                    <Text className="text-sm text-gray-500">{formattedDate}</Text>
                </View>

                <Text className="text-3xl font-bold text-gray-900 mb-3">{report.title}</Text>
                <Text className="text-base text-gray-700 leading-6 mb-6">{report.description}</Text>

                <ReportMiniMap latitude={report.latitud} longitude={report.longitud} status={report.status} />

                {isOwner && (
                    <View className="border-t border-gray-100 pt-6">
                        <StatusSelector
                            currentStatus={report.status}
                            onSelectStatus={handleStatusChange}
                            disabled={isUpdating}
                        />

                        <Pressable
                            onPress={handleDelete}
                            disabled={isUpdating}
                            className="flex-row items-center justify-center bg-red-50 border border-red-200 py-4 rounded-2xl gap-2 active:bg-red-100"
                        >
                            {isUpdating ? (
                                <ActivityIndicator color="#DC2626" />
                            ) : (
                                <>
                                    <FontAwesome6 name="trash-can" size={16} color="#DC2626" />
                                    <Text className="text-base font-bold text-red-600">Eliminar reporte</Text>
                                </>
                            )}
                        </Pressable>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

