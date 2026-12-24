import { AnimatedLogo } from "@/components/auth/AnimatedLogo";
import useSocialAuth from "@/hooks/useSocialAuth";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { Image } from "expo-image";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignInScreen = () => {
    const { handleSocialAuth, loadingStrategy } = useSocialAuth();
    const isGoogleClicked = loadingStrategy === "oauth_google";
    const isLoading = isGoogleClicked;

    return (
        <SafeAreaView className="flex-1 bg-slate-50 justify-between px-6 py-8">
            {/* Círculos decorativos de fondo */}
            <View className="absolute -left-16 -top-10 h-64 w-64 rounded-full bg-blue-100/70" />
            <View className="absolute -right-20 top-48 h-72 w-72 rounded-full bg-amber-100/60" />

            {/* Espacio superior para equilibrar */}
            <View className="h-4" />

            {/* Logo animado central */}
            <View className="items-center">
                <AnimatedLogo />

                {/* Etiquetas de funciones rápidas */}
                <View className="flex-row flex-wrap justify-center gap-3 mt-4 px-2">
                    <View className="bg-white border border-gray-200 px-5 py-3 rounded-2xl shadow-xs">
                        <Text className="text-base font-bold text-gray-700">📍 GPS en tiempo real</Text>
                    </View>
                    <View className="bg-white border border-gray-200 px-5 py-3 rounded-2xl shadow-xs">
                        <Text className="text-base font-bold text-gray-700">📸 Evidencia con foto</Text>
                    </View>
                    <View className="bg-white border border-gray-200 px-5 py-3 rounded-2xl shadow-xs">
                        <Text className="text-base font-bold text-gray-700">👥 Mapas compartidos</Text>
                    </View>
                </View>
            </View>

            {/* Sección inferior con botón de Google */}
            <View className="w-full">
                <Pressable
                    className={`h-14 flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 shadow-sm active:bg-gray-100 ${isLoading ? "opacity-70" : ""
                        }`}
                    disabled={isLoading}
                    onPress={() => handleSocialAuth("oauth_google")}
                >
                    <View className="h-9 w-9 items-center justify-center rounded-full bg-gray-50 border border-gray-100">
                        <Image
                            source={require("../../../assets/images/google.png")}
                            style={{ width: 20, height: 20 }}
                        />
                    </View>

                    <Text className="ml-3 flex-1 text-base font-bold text-gray-800">
                        {isGoogleClicked ? "Conectando con Google..." : "Continuar con Google"}
                    </Text>

                    {isLoading ? (
                        <ActivityIndicator size="small" color="#2563EB" />
                    ) : (
                        <FontAwesome6 name="angle-right" size={18} color="#9CA3AF" iconStyle="solid" />
                    )}
                </Pressable>

                <Text className="text-sm text-gray-400 text-center mt-4 px-4">
                    Al continuar, aceptas contribuir de forma responsable al mapa comunitario de StreetFix.
                </Text>
            </View>
        </SafeAreaView>
    );
};

export default SignInScreen;
