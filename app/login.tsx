"use client"

// app/login.tsx
import { useRouter } from "expo-router"
import { useState } from "react"
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import CameraCapture from "../components/CameraCapture"

export default function FaceLogin() {
  const router = useRouter()
  const [cuil, setCuil] = useState("")
  const [photoUri, setPhotoUri] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [showCamera, setShowCamera] = useState(false)

  const handleRecognize = async (uri: string) => {
    setLoading(true)
    const data = new FormData()
    // @ts-ignore
    data.append("image", { uri, name: "face.jpg", type: "image/jpeg" })

    try {
      const res = await fetch("https://ixk9cqrvwl5t.share.zrok.io/recognize", {
        method: "POST",
        headers: { skip_zrok_interstitial: "true" },
        body: data,
      })
      const json = await res.json()
      console.log("Reconocimiento respuesta:", json)

      if (json.matches && json.matches.length > 0) {
        // Solo permite login si el CUIL ingresado coincide
        if (json.matches.includes(cuil)) {
          router.push({ pathname: "/panel", params: { cuil } })
        } else {
          Alert.alert("Error", "Rostro no coincide con el CUIL ingresado")
        }
      } else {
        Alert.alert("Error", "Rostro no reconocido")
      }
    } catch (err) {
      console.log(err)
      Alert.alert("Error", "No se pudo conectar al servidor")
    } finally {
      setLoading(false)
      setShowCamera(false)
    }
  }

  if (showCamera && photoUri === null) {
    return <CameraCapture onCapture={(uri) => setPhotoUri(uri)} />
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Verificación Facial</Text>
        <Text style={styles.subtitle}>Ingrese su CUIL y tome una foto para acceder</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>CUIL</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingrese su número de CUIL"
          value={cuil}
          onChangeText={setCuil}
          keyboardType="numeric"
          placeholderTextColor="#9ca3af"
        />

        {photoUri ? (
          <TouchableOpacity
            style={[styles.btn, styles.verifyBtn]}
            onPress={() => handleRecognize(photoUri)}
            disabled={loading}
          >
            <Text style={styles.btnText}>Verificar Rostro</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.btn, styles.cameraBtn]}
            onPress={() => setShowCamera(true)}
            disabled={loading}
          >
            <Text style={styles.btnText}>Tomar Foto</Text>
          </TouchableOpacity>
        )}

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#fda4af" />
            <Text style={styles.loadingText}>Verificando...</Text>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 20,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#64748b",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 22,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#64748b",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#fda4af",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: "#f9fafb",
    color: "#64748b",
  },
  btn: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cameraBtn: {
    backgroundColor: "#fda4af",
  },
  verifyBtn: {
    backgroundColor: "#fda4af",
  },
  btnText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
  loadingContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#94a3b8",
    fontWeight: "500",
  },
})
