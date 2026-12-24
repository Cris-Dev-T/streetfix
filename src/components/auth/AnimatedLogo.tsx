import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withSpring,
    withTiming,
} from "react-native-reanimated";

export function AnimatedLogo() {
    // Valores animados del pin
    const pinTranslateY = useSharedValue(-60);
    const pinScale = useSharedValue(0.3);
    const pinBounce = useSharedValue(0);

    // Valor animado de las líneas de la carretera
    const roadOffset = useSharedValue(0);

    // Valores animados del texto
    const textOpacity = useSharedValue(0);
    const textTranslateY = useSharedValue(15);

    useEffect(() => {
        // 1. El pin cae desde arriba y rebota al aterrizar sobre la carretera
        pinTranslateY.value = withSpring(0, { damping: 10, stiffness: 120 });
        pinScale.value = withSpring(1, { damping: 10, stiffness: 120 });

        // 2. Pequeño vaivén continuo del pin (como circulando sobre el pavimento)
        pinBounce.value = withDelay(
            500,
            withRepeat(
                withSequence(
                    withTiming(-5, { duration: 450, easing: Easing.inOut(Easing.ease) }),
                    withTiming(0, { duration: 450, easing: Easing.inOut(Easing.ease) })
                ),
                -1,
                true
            )
        );

        // 3. Movimiento infinito de las líneas amarillas de la carretera
        // Cada segmento mide 48px (28px línea + 20px espacio) para que el bucle sea invisible
        roadOffset.value = withRepeat(
            withTiming(-48, { duration: 600, easing: Easing.linear }),
            -1,
            false
        );

        // 4. El nombre StreetFix aparece suavemente debajo
        textOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
        textTranslateY.value = withDelay(300, withSpring(0, { damping: 14 }));
    }, []);

    const pinStyle = useAnimatedStyle(() => ({
        transform: [
            { translateY: pinTranslateY.value + pinBounce.value },
            { scale: pinScale.value },
        ],
    }));

    const roadLinesStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: roadOffset.value }],
    }));

    const textStyle = useAnimatedStyle(() => ({
        opacity: textOpacity.value,
        transform: [{ translateY: textTranslateY.value }],
    }));

    return (
        <View className="items-center mb-8 w-full">
            {/* Escena: Pin sobre la carretera en movimiento */}
            <View className="items-center justify-end w-64 h-36 mb-6">
                {/* Pin flotando encima de la carretera */}
                <Animated.View
                    style={pinStyle}
                    className="z-10 w-24 h-24 rounded-3xl bg-blue-600 items-center justify-center shadow-lg mb-[-10px]"
                >
                    <FontAwesome6
                        name="location-dot"
                        size={44}
                        color="#FFFFFF"
                        iconStyle="solid"
                    />
                    {/* Insignia de reparación */}
                    <View className="absolute -bottom-1.5 -right-1.5 w-9 h-9 rounded-full bg-amber-400 border-4 border-white items-center justify-center">
                        <FontAwesome6
                            name="wrench"
                            size={14}
                            color="#1F2937"
                            iconStyle="solid"
                        />
                    </View>
                </Animated.View>

                {/* Carretera de asfalto */}
                <View className="w-60 h-11 bg-slate-800 rounded-2xl overflow-hidden justify-center border-b-4 border-slate-950 shadow-md">
                    {/* Orilla superior sutil */}
                    <View className="absolute top-1.5 left-0 right-0 h-[1.5px] bg-slate-600/60" />

                    {/* Líneas amarillas discontinuas en movimiento infinito */}
                    <Animated.View
                        style={roadLinesStyle}
                        className="flex-row items-center w-[400px]"
                    >
                        {Array.from({ length: 8 }).map((_, i) => (
                            <View
                                key={i}
                                className="w-7 h-1.5 bg-amber-400 rounded-full mr-5"
                            />
                        ))}
                    </Animated.View>

                    {/* Orilla inferior sutil */}
                    <View className="absolute bottom-1.5 left-0 right-0 h-[1.5px] bg-slate-600/60" />
                </View>
            </View>

            {/* Título y subtítulo con fuente más grande */}
            <Animated.View style={textStyle} className="items-center">
                <Text className="text-5xl font-black text-gray-900 tracking-tight">
                    Street<Text className="text-blue-600">Fix</Text>
                </Text>
                <Text className="text-lg font-medium text-gray-600 text-center mt-2.5 px-4 leading-6">
                    Reporta baches en segundos y mantén seguras tus calles
                </Text>
            </Animated.View>
        </View>
    );
}
