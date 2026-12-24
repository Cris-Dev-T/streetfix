export default {
    expo: {
        name: "StreetFix",
        slug: "potholesapp",
        version: "1.0.0",
        orientation: "portrait",
        icon: "./assets/images/icon.png",
        scheme: "potholesapp",
        userInterfaceStyle: "automatic",
        ios: {
            icon: "./assets/expo.icon",
        },
        android: {
            package: "com.streetfix.potholesapp",
            config: {
                googleMaps: {
                    apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY,
                },
            },
            adaptiveIcon: {
                backgroundColor: "#26292E",
                foregroundImage: "./assets/images/icon.png",
            },
            predictiveBackGestureEnabled: false,
        },
        web: {
            output: "server",
            favicon: "./assets/images/favicon.png",
        },
        plugins: [
            [
                "expo-router",
                {
                    origin: "https://streetfix-app.expo.app",
                },
            ],
            [
                "expo-splash-screen",
                {
                    backgroundColor: "#0F172A",
                    image: "./assets/images/splash-icon.png",
                    imageWidth: 220,
                },
            ],
            "@clerk/expo",
            "expo-secure-store",
            "expo-web-browser",
            "expo-location",
            "expo-image-picker",
        ],
        experiments: {
            typedRoutes: true,
            reactCompiler: true,
        },
        extra: {
            eas: {
                projectId: "7d0d54ef-c487-4fe1-bde2-f78a1f38b7f2",
            },
        },
    },
};
