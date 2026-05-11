import * as React from "react";
import { View, Text } from "react-native";
import { Link } from "react-router-native";

export default function Home() {
  return (
    <View>
      <Text>Welcome!</Text>
      <Link to="/profile">
        <Text>Visit your profile</Text>
      </Link>
    </View>
  );
}
