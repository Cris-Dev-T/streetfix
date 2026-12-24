import { FriendsMapSection } from "@/components/profile/FriendsMapSection";
import { MyShareCodeCard } from "@/components/profile/MyShareCodeCard";
import { useAuth, useUser } from "@clerk/expo";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { Pressable, ScrollView, Text } from "react-native";

export default function ProfileScreen() {
    const { user } = useUser();
    const { signOut } = useAuth();

    if (!user) return null;

    return (
        <ScrollView
            className="flex-1 bg-gray-50 px-5 pt-14"
            contentContainerClassName="pb-32"
            showsVerticalScrollIndicator={false}
        >
            <Text className="text-3xl font-bold text-gray-900 mb-5">Perfil</Text>

            <MyShareCodeCard
                userId={user.id}
                fullName={user.fullName || ""}
                email={user.primaryEmailAddress?.emailAddress || ""}
                imageUrl={user.imageUrl}
            />

            <FriendsMapSection myUserId={user.id} />

            <Pressable
                onPress={() => signOut()}
                className="flex-row items-center justify-center bg-white border border-red-200 py-4 rounded-2xl gap-2.5 active:bg-red-50"
            >
                <FontAwesome6 name="right-from-bracket" size={16} color="#DC2626" iconStyle="solid" />
                <Text className="text-base font-bold text-red-600">Cerrar sesión</Text>
            </Pressable>
        </ScrollView>
    );
}
