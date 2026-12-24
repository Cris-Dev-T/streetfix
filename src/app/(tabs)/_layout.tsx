import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";

const TabsLayout = () => {
    const { isSignedIn, isLoaded } = useAuth();

    if (!isLoaded) return null;

    if (!isSignedIn) {
        return <Redirect href="/(auth)/sign-in" />
    }

    return (
        <NativeTabs labelVisibilityMode="labeled" >
            <NativeTabs.Trigger name="index">
                <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon md={{ default: "house", selected: "house_with_shield" }} />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="my-reports">
                <NativeTabs.Trigger.Label>My reports</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon md={{ default: "list", selected: "lists" }} />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="profile">
                <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon md={{ default: "person", selected: "account_circle" }} />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="report">
                <NativeTabs.Trigger.Label>Report</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon md={{ default: "add_location", selected: "wrong_location" }} />
            </NativeTabs.Trigger>

        </NativeTabs>
    )
}

export default TabsLayout