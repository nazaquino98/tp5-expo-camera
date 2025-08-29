"use client"

import { useRouter } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

export default function Index() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <View style={styles.backgroundGradient} />

      <View style={styles.content}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Ministerio de Turismo</Text>
          <Text style={styles.subtitle}>Sistema de Verificación</Text>
          <View style={styles.decorativeLine} />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.btn, styles.primaryBtn]} onPress={() => router.push("/login")}>
            <View style={styles.btnContent}>
             
              <Text style={styles.btnText}>Ingresar con Rostro</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, styles.secondaryBtn]} onPress={() => router.push("/register")}>
            <View style={styles.btnContent}>
           
              <Text style={[styles.btnText, styles.secondaryBtnText]}>Registrarse</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc", // Gris muy claro pastel
  },
  backgroundGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#f8fafc", // Gris muy claro pastel
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#64748b", // Azul gris profesional
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 18,
    color: "#94a3b8", // Gris más claro
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "400",
  },
  decorativeLine: {
    width: 60,
    height: 3,
    backgroundColor: "#fda4af", // Coral pastel suave
    borderRadius: 2,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  btn: {
    padding: 18,
    marginBottom: 20,
    borderRadius: 12,
    width: "100%",
    maxWidth: 280,
    shadowColor: "#64748b",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryBtn: {
    backgroundColor: "#fda4af",
  },
  secondaryBtn: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#fda4af",
  },
  btnContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  btnIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 0.3,
  },
  secondaryBtnText: {
    color: "#fda4af",
  },
})
