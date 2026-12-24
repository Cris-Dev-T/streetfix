import { ImagePickerBox } from "@/components/report/ImagePickerBox";
import { useUserLocation } from "@/hooks/useUserLocation";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { useReportsStore } from "@/store/reports-store";
import { useAuth, useUser } from "@clerk/expo";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

export default function ReportScreen() {
    const { user } = useUser();
    const { getToken } = useAuth();
    const router = useRouter();
    const { region, hasPermission } = useUserLocation();
    const { addReport } = useReportsStore();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (!title.trim() || !description.trim() || !imageUri) {
            Alert.alert("Faltan datos", "Agrega un título, una descripción y una foto del bache.");
            return;
        }

        if (!user?.id || !hasPermission) {
            Alert.alert("Ubicación requerida", "Verifica que tu GPS esté activo.");
            return;
        }

        setIsSubmitting(true);
        try {
            const token = await getToken();
            const imagePublicId = await uploadImageToCloudinary(imageUri);

            const ok = await addReport(
                {
                    title: title.trim(),
                    description: description.trim(),
                    latitud: region.latitude,
                    longitud: region.longitude,
                    imageUrl: imagePublicId,
                },
                token
            );

            if (!ok) throw new Error("No se pudo guardar el reporte");

            setTitle("");
            setDescription("");
            setImageUri(null);
            Alert.alert("¡Listo!", "Tu reporte ya aparece en el mapa.");
            router.push("/(tabs)");
        } catch (error) {
            const msg = error instanceof Error ? error.message : "Ocurrió un error";
            Alert.alert("Error", msg);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-white"
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView
                className="flex-1 px-5 pt-14"
                contentContainerClassName="pb-32"
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <Text className="text-3xl font-bold text-gray-900 mb-1">Reportar bache</Text>
                <Text className="text-base text-gray-500 mb-6">
                    Se guardará con tu ubicación GPS actual
                </Text>


                <ImagePickerBox imageUri={imageUri} onImageSelected={setImageUri} />

                <Text className="text-base font-semibold text-gray-700 mb-2">Título</Text>
                <TextInput
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Ej. Bache profundo frente a la escuela"
                    className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-base text-gray-900 mb-5"
                />

                <Text className="text-sm font-semibold text-gray-700 mb-2">Descripción</Text>
                <TextInput
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Detalles de tamaño, peligro o referencias..."
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                    className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-base text-gray-900 mb-5 h-24"
                />

                <View className="flex-row items-center bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 mb-6 gap-3">
                    <FontAwesome6 name="location-crosshairs" size={18} color="#059669" iconStyle="solid" />
                    <View className="flex-1">
                        <Text className="text-sm font-semibold text-emerald-800">
                            Ubicación GPS lista
                        </Text>
                        <Text className="text-xs text-emerald-700">
                            {region.latitude.toFixed(5)}, {region.longitude.toFixed(5)}
                        </Text>
                    </View>
                </View>

                <Pressable
                    onPress={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-blue-600 py-4 rounded-2xl items-center justify-center active:bg-blue-700 disabled:opacity-50"
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white font-bold text-base">Guardar reporte</Text>
                    )}
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
