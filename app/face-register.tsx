// app/login.tsx
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";
import CameraCapture from "@/components/CameraCapture";

export default function FaceLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(true);

  const handleRecognize = async (uri: string) => {
    setLoading(true);
    const data = new FormData();
    // @ts-ignore
    data.append("image", { uri, name: "face.jpg", type: "image/jpeg" });

    try {
      const res = await fetch("https://52ve8mm1q0ra.share.zrok.io/recognize", {
        method: "POST",
        headers: { skip_zrok_interstitial: "true" },
        body: data,
      });
      const json = await res.json();
      console.log("Reconocimiento respuesta:", json);

      if (json.matches && json.matches.length > 0) {
        const cuilReconocido = json.matches.find(
          (m: string) => m !== "unknown"
        );
        if (cuilReconocido) {
          router.push({ pathname: "/panel", params: { cuil: cuilReconocido } });
        } else {
          Alert.alert("Error", "Rostro no reconocido");
        }
      } else {
        Alert.alert("Error", "Rostro no reconocido");
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "No se pudo conectar al servidor");
    } finally {
      setLoading(false);
      setShowCamera(true);
    }
  };

  if (showCamera) {
    return <CameraCapture onCapture={handleRecognize} />;
  }

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color="#000" />}
      <Text>Acércate a la cámara para iniciar sesión</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});