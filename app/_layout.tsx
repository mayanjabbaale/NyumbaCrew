import { Stack, SplashScreen } from "expo-router";
import "@/global.css";
import { useFonts } from "expo-font";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Saira-VariableFont_wdth,wght": require("@/assets/fonts/Saira-VariableFont_wdth,wght.ttf"),
    "Saira_Condensed-Regular": require("@/assets/fonts/static/Saira_Condensed-Regular.ttf"),
    "Saira_Condensed-Bold": require("@/assets/fonts/static/Saira_Condensed-Bold.ttf"),
    "Saira_Condensed-Italic": require("@/assets/fonts/static/Saira_Condensed-Italic.ttf")
  });

  useEffect(() => {
    if (fontsLoaded){
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded])

  return <Stack screenOptions={{headerShown: false}} />;
}
