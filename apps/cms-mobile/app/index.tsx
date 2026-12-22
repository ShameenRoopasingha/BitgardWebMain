import { Redirect } from "expo-router";
import { useAuth } from "../src/lib/auth-context";

export default function Index() {
  const { admin } = useAuth();
  if (admin) {
    return <Redirect href="/(tabs)" />;
  }
  return <Redirect href="/(auth)/login" />;
}
