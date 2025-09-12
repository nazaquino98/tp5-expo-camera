"use client"

import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Button,
} from "react-native"
import { CameraView, useCameraPermissions, BarcodeScanningResult } from "expo-camera"

export default function Panel() {
  const { cuil } = useLocalSearchParams<{ cuil: string }>()
  const router = useRouter()

  const [scanning, setScanning] = useState(false)
  const [productos, setProductos] = useState<{ id: number; codigo: string }[]>([])

  // Hook de permisos
  const [cameraPermission, requestPermission] = useCameraPermissions()

  useEffect(() => {
    if (!cameraPermission?.granted) {
      requestPermission()
    }
  }, [cameraPermission])

  const handleLogout = () => {
    router.push("/")
  }

  const handleScan = (result: BarcodeScanningResult) => {
    setScanning(false)
    const nuevo = { id: Date.now(), codigo: result.data }
    setProductos([...productos, nuevo])
    Alert.alert("Éxito", `Producto agregado: ${result.data}`)
  }

  const eliminarProducto = (id: number) => {
    setProductos(productos.filter((p) => p.id !== id))
    Alert.alert("Eliminado", "Producto eliminado con éxito")
  }

  if (!cameraPermission) {
    return (
      <View style={styles.container}>
        <Text>Solicitando permisos de cámara...</Text>
      </View>
    )
  }

  if (!cameraPermission.granted) {
    return (
      <View style={styles.container}>
        <Text>No se concedió acceso a la cámara</Text>
        <Button title="Solicitar permiso" onPress={requestPermission} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {scanning ? (
        <CameraView
          style={StyleSheet.absoluteFillObject}
          onBarcodeScanned={handleScan}
          barcodeScannerSettings={{
            barcodeTypes: ["qr"], // solo códigos QR
          }}
        />
      ) : (
        <>
          <View style={styles.header}>
            <Text style={styles.title}>Panel de Usuario</Text>
            <Text style={styles.subtitle}>Bienvenida al sistema</Text>
          </View>

          <View style={styles.userInfo}>
            <Text style={styles.label}>CUIL reconocido:</Text>
            <Text style={styles.cuilText}>{cuil}</Text>
          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => setScanning(true)}
          >
            <Text style={styles.logoutButtonText}>Escanear Producto</Text>
          </TouchableOpacity>

          <FlatList
            data={productos}
            keyExtractor={(item) => item.id.toString()}
            style={{ marginTop: 20, width: "100%", maxWidth: 320 }}
            renderItem={({ item }) => (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  backgroundColor: "#ffffff",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 8,
                }}
              >
                <Text style={{ fontSize: 16, color: "#475569" }}>
                  Código: {item.codigo}
                </Text>
                <TouchableOpacity
                  style={{
                    backgroundColor: "#f87171",
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 8,
                  }}
                  onPress={() => eliminarProducto(item.id)}
                >
                  <Text style={{ color: "#fff", fontWeight: "600" }}>
                    Eliminar
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          />

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingHorizontal: 24,
    paddingTop: 80,
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#64748b",
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#94a3b8",
    fontWeight: "400",
    textAlign: "center",
  },
  userInfo: {
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 16,
    marginBottom: 40,
    width: "100%",
    maxWidth: 320,
    alignItems: "center",
    shadowColor: "#64748b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: "#94a3b8",
    fontWeight: "500",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cuilText: {
    fontSize: 18,
    color: "#64748b",
    fontWeight: "600",
    textAlign: "center",
  },
  logoutButton: {
    backgroundColor: "#fda4af",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: "100%",
    maxWidth: 320,
    shadowColor: "#fda4af",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
    marginTop: 10,
  },
  logoutButtonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 0.3,
  },
})
