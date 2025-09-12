"use client"

// app/register.tsx
import { useRouter } from "expo-router"
import { useState } from "react"
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import CameraCapture from "@/components/CameraCapture"

export default function Register() {
  const router = useRouter()
  const [cuil, setCuil] = useState("")
  const [photoUri, setPhotoUri] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [showCamera, setShowCamera] = useState(false)

  const handleRegister = async () => {
    if (!cuil || !photoUri) return Alert.alert("Error", "Ingrese CUIL y foto")

    setLoading(true)
    const data = new FormData()
    // @ts-ignore
    data.append("image", {
      uri: photoUri,
      name: "face.jpg",
      type: "image/jpeg",
    })
    data.append("cuil", cuil)

    try {
      const res = await fetch("https://ixk9cqrvwl5t.share.zrok.io/register", {
        method: "POST",
        headers: { skip_zrok_interstitial: "true" },
        body: data,
      })
      const json = await res.json()
      console.log("Registro respuesta:", json)
      Alert.alert("Registro exitoso", json.message)
      router.push("/login")
    } catch (err) {
      console.log(err)
      Alert.alert("Error", "No se pudo registrar")
    } finally {
      setLoading(false)
    }
  }

  if (showCamera) {
    return (
      <CameraCapture
        onCapture={(uri) => {
          setPhotoUri(uri)
          setShowCamera(false)
        }}
      />
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Registro de Usuario</Text>
        <Text style={styles.subtitle}>Complete los datos para registrarse</Text>

        <View style={styles.form}>
          <Text style={styles.label}>CUIL:</Text>
          <TextInput
            style={styles.input}
            placeholder="Ingrese su CUIL"
            placeholderTextColor="#94a3b8"
            value={cuil}
            onChangeText={setCuil}
            keyboardType="numeric"
          />

          <TouchableOpacity style={[styles.button, styles.cameraButton]} onPress={() => setShowCamera(true)}>
            <Text style={styles.buttonText}>📷 Tomar Foto</Text>
          </TouchableOpacity>

          {photoUri && (
            <View style={styles.photoConfirmation}>
              <Text style={styles.photoText}>✓ Foto capturada correctamente</Text>
            </View>
          )}

          <TouchableOpacity style={[styles.button, styles.registerButton]} onPress={handleRegister} disabled={loading}>
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>Registrar</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc", // Light pastel gray background
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#64748b", // Professional blue-gray
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#94a3b8", // Lighter blue-gray
    textAlign: "center",
    marginBottom: 32,
  },
  form: {
    gap: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#64748b",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#64748b",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  button: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cameraButton: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#fda4af", // Soft coral pastel accent
  },
  registerButton: {
    backgroundColor: "#fda4af", // Soft coral pastel accent
    marginTop: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#64748b",
  },
  photoConfirmation: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#fda4af",
  },
  photoText: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
})
