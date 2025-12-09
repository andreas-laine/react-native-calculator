import { Stack } from "expo-router/build/layouts/Stack";
import Calculator from "../Components/Calculator";

export default function Index() {
  return (
    <>
    <Stack.Screen options={{ title: "Calculator" }} />
    <Calculator />
    </>
  );
}
