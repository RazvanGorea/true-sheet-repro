import { View } from "@/components/Themed";
import { TrueSheet } from "@lodev09/react-native-true-sheet";
import { useRouter } from "expo-router";
import { useRef } from "react";
import { Button, StyleSheet, Text } from "react-native";

export default function TabOneScreen() {
  const sheetRef = useRef<TrueSheet>(null);

  const router = useRouter();

  return (
    <View style={styles.container}>
      <Button
        title="Open RN Modal"
        onPress={() => {
          router.navigate("/modal");
        }}
      />
      <Button
        title="Open True Sheet"
        onPress={() => {
          sheetRef.current?.present();
        }}
      />

      <TrueSheet ref={sheetRef} detents={[0.3]} dimmed={false}>
        <View
          style={{
            height: 200,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text>True Sheet</Text>
          <Button
            title="Dismiss"
            onPress={() => {
              sheetRef.current?.dismiss();
            }}
          />
        </View>
      </TrueSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
});
