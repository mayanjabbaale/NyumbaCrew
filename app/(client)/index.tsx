import "@/global.css";
import * as Location from "expo-location";
import { ChevronDown, Search } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return "Good morning";
  }

  if (hour >= 12 && hour < 17) {
    return "Good afternoon";
  }

  if (hour >= 17 && hour < 21) {
    return "Good evening";
  }

  return "Good night";
}

function formatLocationLabel(address?: Location.LocationGeocodedAddress | null) {
  if (!address) {
    return "Current location";
  }

  const area = address.city ?? address.subregion ?? address.region;
  const parts = [area, address.country].filter(Boolean);

  return parts.length > 0 ? parts.join(", ") : "Current location";
}

export default function App() {
  const greeting = getGreeting();
  const [locationLabel, setLocationLabel] = useState("Getting location...");
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const refreshLocation = async () => {
    setIsLoadingLocation(true);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setLocationLabel("Location permission needed");
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const [address] = await Location.reverseGeocodeAsync({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });

      setLocationLabel(formatLocationLabel(address));
    } catch {
      setLocationLabel("Location unavailable");
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleLocationPress = () => {
    void refreshLocation();
  };

  useEffect(() => {
    void refreshLocation();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between border-b border-black/5 bg-white px-5 py-4">
        <View className="flex-1 pr-3">
          <Text className="text-xs font-semibold uppercase tracking-[0.25em] text-black/40">
            {greeting}
          </Text>
          <Text className="mt-1 text-[22px] font-semibold text-black">
            Hello, Pius
          </Text>
        </View>

        <Pressable
          onPress={handleLocationPress}
          disabled={isLoadingLocation}
          className="mr-3 flex-row items-center rounded-full bg-black/5 px-3 py-2"
        >
          <View className="max-w-[140px]">
            <Text
              numberOfLines={1}
              className="text-xs font-medium text-black/70"
            >
              {isLoadingLocation ? "Updating..." : locationLabel}
            </Text>
          </View>
          <ChevronDown size={14} color="#404040" strokeWidth={2.25} />
        </Pressable>

        <Pressable className="h-11 w-11 items-center justify-center rounded-full bg-green-50">
          <Search size={20} color="#166534" strokeWidth={2.25} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}