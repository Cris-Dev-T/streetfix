import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import * as ImagePicker from "expo-image-picker";
import { Alert, Image, Pressable, Text, View } from "react-native";

interface ImagePickerBoxProps {
    imageUri: string | null;
    onImageSelected: (uri: string) => void;
}

export function ImagePickerBox({ imageUri, onImageSelected }: ImagePickerBoxProps) {
    const pickFromGallery = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.6,
            base64: true,
        });

        if (!result.canceled && result.assets[0].base64) {
            // <-- 2. Pasa el base64, NO result.assets[0].uri
            onImageSelected(`data:image/jpeg;base64,${result.assets[0].base64}`);
        }
    };

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== "granted") {
            Alert.alert("Permiso denegado", "Necesitamos acceso a la cámara para tomar la foto.");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.6,
            base64: true,
        });

        if (!result.canceled && result.assets[0].base64) {
            // <-- 2. Pasa el base64, NO result.assets[0].uri
            onImageSelected(`data:image/jpeg;base64,${result.assets[0].base64}`);

        }
    };

    return (
        <View className="mb-5">
            <Text className="text-base font-semibold text-gray-700 mb-2">
                Foto del bache
            </Text>

            {imageUri ? (
                <View className="relative rounded-2xl overflow-hidden border border-gray-200">
                    <Image source={{ uri: imageUri }} className="w-full h-56" resizeMode="cover" />
                    <Pressable
                        onPress={takePhoto}
                        className="absolute bottom-3 right-3 bg-black/75 px-3.5 py-2.5 rounded-xl flex-row items-center gap-2"
                    >
                        <FontAwesome6 name="camera" size={16} color="white" iconStyle="solid" />
                        <Text className="text-white text-sm font-semibold">Cambiar foto</Text>
                    </Pressable>
                </View>
            ) : (
                <View className="flex-row gap-3">
                    <Pressable
                        onPress={takePhoto}
                        className="flex-1 bg-blue-50 border-2 border-dashed border-blue-300 rounded-2xl py-8 items-center justify-center active:bg-blue-100"
                    >
                        <FontAwesome6 name="camera" size={28} color="#2563EB" iconStyle="solid" />
                        <Text className="text-blue-700 text-base font-semibold mt-2">Tomar foto</Text>
                    </Pressable>

                    <Pressable
                        onPress={pickFromGallery}
                        className="flex-1 bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl py-8 items-center justify-center active:bg-gray-100"
                    >
                        <FontAwesome6 name="images" size={28} color="#4B5563" iconStyle="solid" />
                        <Text className="text-gray-700 text-base font-semibold mt-2">Galería</Text>
                    </Pressable>
                </View>
            )}
        </View>
    );

}
