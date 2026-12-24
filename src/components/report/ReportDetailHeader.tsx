import { getCloudinaryUrl } from "@/lib/cloudinary";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { Image, Pressable, View } from "react-native";

interface ReportDetailHeaderProps {
    imageUrl: string;
    onBack: () => void;
}

export function ReportDetailHeader({ imageUrl, onBack }: ReportDetailHeaderProps) {
    return (
        <View className="relative">
            <Image
                source={{ uri: getCloudinaryUrl(imageUrl) }}
                className="w-full h-72 bg-gray-200"
                resizeMode="cover"
            />
            <Pressable
                onPress={onBack}
                className="absolute top-12 left-4 bg-black/65 w-11 h-11 rounded-full items-center justify-center"
            >
                <FontAwesome6 name="arrow-left" size={18} color="white" iconStyle="solid" />
            </Pressable>
        </View>
    );
}
