import { SharedMap } from "@/lib/server/db/schema";
import { useReportsStore } from "@/store/reports-store";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";

interface FriendsMapSectionProps {
    myUserId: string;
}

export function FriendsMapSection({ myUserId }: FriendsMapSectionProps) {
    const { fetchReports } = useReportsStore();

    const [friendCode, setFriendCode] = useState("");
    const [connections, setConnections] = useState<SharedMap[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const loadConnections = async () => {
        try {
            const res = await fetch(`/api/share?userId=${myUserId}`);
            const data = await res.json();
            if (res.ok) setConnections(data.connections);
        } catch (error) {
            console.error("Error cargando amigos:", error);
        }
    };

    useEffect(() => {
        loadConnections();
    }, [myUserId]);

    const handleAddFriend = async () => {
        const cleanCode = friendCode.trim();
        if (!cleanCode) return;

        setIsLoading(true);
        try {
            const res = await fetch("/api/share", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ myUserId, friendUserId: cleanCode }),
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "No se pudo agregar el código");

            setFriendCode("");
            await loadConnections();
            await fetchReports(myUserId); // Actualiza los pines del mapa al instante
            Alert.alert("¡Conectado!", "Ahora verás los reportes de esta persona en tu mapa.");
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Error al conectar";
            Alert.alert("Error", msg);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRemoveFriend = async (friendUserId: string) => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/share", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ myUserId, friendUserId }),
            });

            if (!res.ok) throw new Error("No se pudo desconectar");

            await loadConnections();
            await fetchReports(myUserId); // Quita sus pines de tu mapa al instante
        } catch (err) {
            Alert.alert("Error", "No se pudo quitar este mapa.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View className="bg-white border border-gray-200 rounded-2xl p-5 mb-6">
            <Text className="text-lg font-bold text-gray-900 mb-1">
                Mapas de amigos
            </Text>
            <Text className="text-sm text-gray-500 mb-4">
                Pega el código de un amigo o familiar para ver sus baches en tu mapa.
            </Text>

            <View className="flex-row gap-2 mb-5">
                <TextInput
                    value={friendCode}
                    onChangeText={setFriendCode}
                    placeholder="user_2abc..."
                    autoCapitalize="none"
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-base text-gray-900"
                />
                <Pressable
                    onPress={handleAddFriend}
                    disabled={isLoading || !friendCode.trim()}
                    className="bg-emerald-600 px-5 rounded-xl items-center justify-center active:bg-emerald-700 disabled:opacity-50"
                >
                    {isLoading ? (
                        <ActivityIndicator color="white" size="small" />
                    ) : (
                        <Text className="text-white font-bold text-base">Agregar</Text>
                    )}
                </Pressable>
            </View>

            {connections.length > 0 ? (
                <View>
                    <Text className="text-sm font-semibold text-gray-700 mb-2">
                        Mapas conectados ({connections.length})
                    </Text>
                    {connections.map((conn) => (
                        <View
                            key={conn.id}
                            className="flex-row items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-3 mb-2"
                        >
                            <Text className="text-sm font-mono text-gray-700 flex-1 mr-2" numberOfLines={1}>
                                {conn.ownerId}
                            </Text>
                            <Pressable
                                onPress={() => handleRemoveFriend(conn.ownerId)}
                                className="bg-red-100 px-3 py-1.5 rounded-lg"
                            >
                                <Text className="text-xs font-bold text-red-700">Quitar</Text>
                            </Pressable>
                        </View>
                    ))}
                </View>
            ) : (
                <Text className="text-sm text-gray-400 text-center py-2">
                    Aún no has agregado ningún mapa compartido.
                </Text>
            )}
        </View>
    );
}
