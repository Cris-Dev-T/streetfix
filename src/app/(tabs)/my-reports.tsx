import { ReportCard } from "@/components/report/ReportCard";
import { useReportsStore } from "@/store/reports-store";
import { useAuth, useUser } from "@clerk/expo";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { useRouter } from "expo-router";
import { FlatList, RefreshControl, Text, View } from "react-native";

export default function MyReportsScreen() {
    const { user } = useUser();
    const { getToken } = useAuth();
    const router = useRouter();
    const { reports, isLoading, fetchReports } = useReportsStore();

    // Filtramos únicamente los reportes creados por el usuario actual
    const myReports = reports.filter((r) => r.userId === user?.id);

    const handleRefresh = async () => {
        if (!user?.id) return;
        const token = await getToken();
        await fetchReports(token);
    };

    return (
        <View className="flex-1 bg-gray-50 px-5 pt-14">
            <Text className="text-3xl font-bold text-gray-900 mb-1">Mis reportes</Text>
            <Text className="text-base text-gray-500 mb-5">
                {myReports.length} {myReports.length === 1 ? "bache reportado" : "baches reportados"}
            </Text>

            <FlatList
                data={myReports}
                keyExtractor={(item) => item.id}
                contentContainerClassName="pb-32"
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
                }
                renderItem={({ item }) => (
                    <ReportCard
                        report={item}
                        onPress={() =>
                            router.push({
                                pathname: "/report/[id]",
                                params: { id: item.id },
                            })
                        }
                    />
                )}
                ListEmptyComponent={
                    <View className="items-center justify-center py-20 px-6">
                        <View className="w-16 h-16 rounded-full bg-gray-200 items-center justify-center mb-4">
                            <FontAwesome6 name="road" size={26} color="#6B7280" iconStyle="solid" />
                        </View>
                        <Text className="text-lg font-bold text-gray-800 text-center mb-1">
                            Aún no tienes reportes
                        </Text>
                        <Text className="text-base text-gray-500 text-center">
                            Ve a la pestaña Report para registrar el primer bache en tu zona.
                        </Text>
                    </View>
                }
            />
        </View>
    );
}
