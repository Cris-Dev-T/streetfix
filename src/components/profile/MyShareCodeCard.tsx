import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { Image, Pressable, Share, Text, View } from "react-native";

interface MyShareCodeCardProps {
    userId: string;
    fullName: string;
    email: string;
    imageUrl?: string;
}

export function MyShareCodeCard({
    userId,
    fullName,
    email,
    imageUrl,
}: MyShareCodeCardProps) {
    const handleShareCode = async () => {
        await Share.share({
            message: `Agrega mi mapa de baches en StreetFix usando mi código:\n\n${userId}`,
        });
    };

    return (
        <View className="bg-white border border-gray-200 rounded-2xl p-5 mb-6">
            <View className="flex-row items-center gap-4 mb-5">
                {imageUrl ? (
                    <Image source={{ uri: imageUrl }} className="w-16 h-16 rounded-full bg-gray-200" />
                ) : (
                    <View className="w-16 h-16 rounded-full bg-blue-100 items-center justify-center">
                        <FontAwesome6 name="user" size={24} color="#2563EB" iconStyle="solid" />
                    </View>
                )}

                <View className="flex-1">
                    <Text className="text-xl font-bold text-gray-900" numberOfLines={1}>
                        {fullName || "Usuario"}
                    </Text>
                    <Text className="text-sm text-gray-500" numberOfLines={1}>
                        {email}
                    </Text>
                </View>
            </View>

            <Text className="text-sm font-semibold text-gray-700 mb-2">
                Tu código para compartir tu mapa
            </Text>

            <View className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 mb-3">
                <Text selectable className="text-sm font-mono text-gray-800">
                    {userId}
                </Text>
            </View>

            <Pressable
                onPress={handleShareCode}
                className="flex-row items-center justify-center bg-blue-600 py-3.5 rounded-xl gap-2 active:bg-blue-700"
            >
                <FontAwesome6 name="share-nodes" size={16} color="white" iconStyle="solid" />
                <Text className="text-white font-bold text-base">Compartir mi código</Text>
            </Pressable>
        </View>
    );
}
