"use client"

import { useState } from "react"
import { StyleSheet, Text, View, TouchableOpacity, Dimensions, ActivityIndicator } from "react-native"
import { CameraView, useCameraPermissions } from "expo-camera"
import { LinearGradient } from "expo-linear-gradient"

const { width, height } = Dimensions.get("window")

export default function Index() {
  const [permission, requestPermission] = useCameraPermissions()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  if (!permission) {
    return (
      <LinearGradient colors={["#fce4ec", "#f8bbd9"]} style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando permisos...</Text>
        </View>
      </LinearGradient>
    )
  }

  if (!permission.granted) {
    return (
      <LinearGradient colors={["#fce4ec", "#f8bbd9"]} style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionTitle}>Acceso a Cámara</Text>
          <Text style={styles.permissionText}>Necesitamos acceso a tu cámara para el reconocimiento facial</Text>
          <TouchableOpacity style={styles.primaryButton} onPress={requestPermission}>
            <Text style={styles.buttonText}>Conceder Permisos</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    )
  }

  const handleFakeFaceRecognition = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsLoggedIn(true)
      setShowCamera(false)
    }, 3000) // 3 segundos simulando verificación
  }

  if (isLoading) {
    return (
      <LinearGradient colors={["#f48fb1", "#f06292"]} style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Verificando rostro...</Text>
        </View>
      </LinearGradient>
    )
  }

  if (isLoggedIn) {
    return (
      <LinearGradient colors={["#f8bbd9", "#e8f5e8"]} style={styles.container}>
        <View style={styles.successContainer}>
          <Text style={styles.successTitle}>¡Bienvenido!</Text>
          <Text style={styles.successText}>Iniciaste sesión exitosamente con reconocimiento facial</Text>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => {
              setIsLoggedIn(false)
              setShowCamera(false)
            }}
          >
            <Text style={styles.buttonText}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    )
  }

  return (
    <LinearGradient colors={["#fce4ec", "#f48fb1"]} style={styles.container}>
      {showCamera ? (
        <View style={styles.cameraContainer}>
          <Text style={styles.cameraTitle}>Reconocimiento Facial</Text>
          <View style={styles.cameraWrapper}>
            <CameraView style={styles.camera} facing="front" />
            <View style={styles.cameraOverlay}>
              <View style={styles.faceFrame} />
            </View>
          </View>
          <Text style={styles.instructionText}>Posiciona tu rostro dentro del marco</Text>
          <TouchableOpacity style={styles.scanButton} onPress={handleFakeFaceRecognition}>
            <Text style={styles.buttonText}>Escanear Rostro</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={() => setShowCamera(false)}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.welcomeContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={() => setShowCamera(true)}>
            <Text style={styles.buttonText}>Iniciar Sesión con reconocimiento facial</Text>
          </TouchableOpacity>
        </View>
      )}
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // Loading styles
  loadingContainer: {
    alignItems: "center",
    padding: 40,
  },
  loadingText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
  },

  // Permission styles
  permissionContainer: {
    alignItems: "center",
    padding: 40,
    backgroundColor: "rgba(248, 187, 208, 0.3)",
    borderRadius: 20,
    margin: 20,
    borderWidth: 1,
    borderColor: "rgba(173, 20, 87, 0.2)",
  },
  permissionTitle: {
    color: "#ad1457",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  permissionText: {
    color: "#c2185b",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
    opacity: 0.9,
  },

  // Success styles
  successContainer: {
    alignItems: "center",
    padding: 40,
    backgroundColor: "rgba(248, 187, 208, 0.3)",
    borderRadius: 20,
    margin: 20,
    borderWidth: 1,
    borderColor: "rgba(173, 20, 87, 0.2)",
  },
  successTitle: {
    color: "#ad1457",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  successText: {
    color: "#c2185b",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    opacity: 0.9,
  },

  // Welcome styles
  welcomeContainer: {
    alignItems: "center",
    padding: 40,
  },

  // Camera styles
  cameraContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  cameraTitle: {
    color: "#ad1457",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  cameraWrapper: {
    position: "relative",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
  },
  camera: {
    width: width * 0.8,
    height: height * 0.5,
  },
  cameraOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  faceFrame: {
    width: 200,
    height: 250,
    borderWidth: 3,
    borderColor: "#e91e63",
    borderRadius: 100,
    backgroundColor: "transparent",
  },
  instructionText: {
    color: "#c2185b",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    opacity: 0.9,
  },

  // Button styles
  primaryButton: {
    backgroundColor: "rgba(233, 30, 99, 0.8)",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
  },
  secondaryButton: {
    backgroundColor: "rgba(248, 187, 208, 0.7)",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
  },
  scanButton: {
    backgroundColor: "#e91e63",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
  },
  cancelButton: {
    backgroundColor: "transparent",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(233, 30, 99, 0.3)",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  cancelButtonText: {
    color: "#c2185b",
    fontSize: 14,
    textAlign: "center",
    opacity: 0.8,
  },
})
