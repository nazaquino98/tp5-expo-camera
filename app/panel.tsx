"use client"

import { useLocalSearchParams, useRouter } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

export default function Panel() {
  const { cuil } = useLocalSearchParams<{ cuil: string }>()
  const router = useRouter()

  const handleLogout = () => {
    // Simplemente redirige al inicio
    router.push("/")
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Panel de Usuario</Text>
        <Text style={styles.subtitle}>Bienvenida al sistema</Text>
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.label}>CUIL reconocido:</Text>
        <Text style={styles.cuilText}>{cuil}</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc", // Gris claro pastel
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
    color: "#64748b", // Azul gris profesional
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#94a3b8", // Azul gris más claro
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
    backgroundColor: "#fda4af", // Coral pastel suave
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
  },
  logoutButtonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 0.3,
  },
})
