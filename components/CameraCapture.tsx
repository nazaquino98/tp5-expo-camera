import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CameraCapture({
  onCapture,
}: {
  onCapture: (uri: string) => void;
}) {
  const [permission, requestPermission] = useCameraPermissions();
  const [loading, setLoading] = useState(false);
  const cameraRef = useRef(null);

  if (!permission) return <Text>Cargando permisos...</Text>;
  if (!permission.granted) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Se requiere acceso a la cámara</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text>Dar permisos</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (cameraRef.current) {
      setLoading(true);
      // @ts-ignore
      const photo = await cameraRef.current.takePictureAsync({ base64: false });
      setLoading(false);
      onCapture(photo.uri);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing="front" />
      {loading ? (
        <ActivityIndicator size="large" color="#fff" style={styles.spinner} />
      ) : (
        <TouchableOpacity style={styles.captureBtn} onPress={takePhoto}>
          <Text style={styles.btnText}>📸</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  captureBtn: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 20,
    borderRadius: 50,
  },
  btnText: { color: "#fff", fontSize: 18 },
  spinner: { position: "absolute", bottom: 40, alignSelf: "center" },
});