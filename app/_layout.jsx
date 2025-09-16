import { Stack } from "expo-router";

export default function RootLayout() {
  return (
		<Stack
			screenOptions={{
				headerStyle: {
					backgroundColor: "#8618c5ff",
				},
				headerTintColor: "#fff",
				headerTitleStyle: {
					fontSize: 20,
					fontWeight: "bold",
				},
				headerTitleAlign: "center",
				contentStyle: {
					paddingHorizontal: 10,
					paddingTop: 10,
					backgroundColor: "#fff",
				},
			}}>
			<Stack.Screen name="index" options={{ title: "Home" }} />
			<Stack.Screen name="notes" options={{ headerTitle: "Notes" }} />
		</Stack>
	);
}
