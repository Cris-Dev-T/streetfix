import { useAuth } from '@clerk/expo';
import { Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';

const AuthRoutesLayout = () => {
    const { isSignedIn, isLoaded } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (isLoaded && isSignedIn) {
            router.replace("/(tabs)");
        }
    }, [isLoaded, isSignedIn]);

    if (!isLoaded || isSignedIn) return null;

    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        />
    );
};

export default AuthRoutesLayout;
