// import { StyleSheet } from "react-native";

// export const colors = {
//   primary: "#1abc9c",
//   secondary: "#f39c12",
//   accent: "#f1c40f",
//   background: "#2c3e50",
//   card: "#ecf0f1",
//   textPrimary: "#fff",
//   textSecondary: "#333",
//   error: "#e74c3c",
//   success: "#27ae60",
// };

// export const globalStyles = StyleSheet.create({
//   // kontenery
//   container: {
//     flex: 1,
//     padding: 20,          // margines od krawędzi
//     paddingTop: 20,       // można dodać osobno top padding, jeśli SafeAreaView nie wystarcza
//     paddingBottom: 20,
//     alignItems: "center",
//     justifyContent: "flex-start", // góra zamiast środka dla list, zmienić na 'center' jeśli potrzebne
//     backgroundColor: "#f2f2f2",
//   },
//     safeArea: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     backgroundColor: "#f2f2f2",
//   },
//   content: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },

//   timerBox: { alignItems: "center", marginBottom: 20 },
//   timer: { fontSize: 40, fontWeight: "bold" },
//   option: { fontSize: 18, padding: 8, borderRadius: 8, marginVertical: 3, textAlign: "center", backgroundColor: "#e0e0e0" }, 
//   selected: { fontSize: 18, fontWeight: "bold", padding: 8, borderRadius: 8, marginVertical: 3, textAlign: "center", backgroundColor: "#4caf50", color: "#fff" },
//   backCard: { position: "absolute", top: 0, backgroundColor: "#ffe", justifyContent: "center", alignItems: "center", width: 280, height: 160, borderRadius: 16 },
//   impostor: { color: "#e53935", fontWeight: "bold" },
//   word: { color: "#43a047", fontWeight: "bold" },

//   // teksty
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     marginBottom: 20,
//     textAlign: "center",
//     color: "#333",
//   },
//   subtitle: {
//     fontSize: 18,
//     color: "#555",
//     textAlign: "center",
//     marginBottom: 40,
//   },
//   header: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 10,
//     textAlign: "center",
//   },
//   desc: {
//     textAlign: "center",
//     marginBottom: 20,
//     color: "#555",
//   },
//   timer: {
//     fontSize: 40,
//     fontWeight: "bold",
//   },
//   playerName: {
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   winner: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 8,
//   },
//   hint: {
//     marginTop: 10,
//     fontStyle: "italic",
//     color: "#555",
//   },

//   // przyciski
//   startButton: {
//     backgroundColor: "#fff",
//     paddingVertical: 15,
//     paddingHorizontal: 40,
//     borderRadius: 12,
//     alignItems: "center",
//   },
//   startText: {
//     color: "#4BCFFA",
//     fontSize: 20,
//     fontWeight: "bold",
//   },
//   button: {
//     paddingVertical: 12,
//     paddingHorizontal: 25,
//     borderRadius: 12,
//     backgroundColor: "#2196f3",
//     alignItems: "center",
//     marginVertical: 5,
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   voteButton: {
//     padding: 8,
//     margin: 5,
//     backgroundColor: "#eee",
//     borderRadius: 6,
//     borderWidth: 1,
//     borderColor: "#aaa",
//     textAlign: "center",
//   },
//   nextButton: {
//     marginTop: 20,
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     backgroundColor: "#2196f3",
//     borderRadius: 12,
//   },

//   // inputy
//   input: {
//     borderWidth: 1,
//     borderColor: "#aaa",
//     padding: 10,
//     borderRadius: 8,
//     backgroundColor: "#fff",
//     marginVertical: 8,
//   },
//   labelRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     marginVertical: 10,
//   },
//   label: {
//     marginTop: 15,
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#555",
//   },

//   // karty / boxy
//   cardContainer: {
//     width: "100%",         // cała szerokość listy
//     alignItems: "center",  // wycentrowanie kart
//     marginBottom: 12,
//   },
//   card: {
//     width: 280,
//     height: 160,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//     alignItems: "center",
//     borderRadius: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.15,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   playerCard: {
//     padding: 12,
//     marginVertical: 4,
//     backgroundColor: "#fff",
//     borderRadius: 10,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   cardText: {
//     fontSize: 22,
//     textAlign: "center",
//   },

//   // specjalne układy
//   impostorControl: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginVertical: 10,
//   },
//   switchRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginVertical: 10,
//   },

//   // modal
//   modalBackground: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "rgba(0,0,0,0.5)",
//   },
//   modalContent: {
//     width: 300,
//     padding: 20,
//     backgroundColor: "#fff",
//     borderRadius: 12,
//   },

//   // timer / specjalne boxy
//   timerBox: {
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   resultBox: {
//     marginTop: 10,
//     alignItems: "center",
//   },
//   switchContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginVertical: 10,
//   },
//   numberAdjustRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginVertical: 10,
//   },
//   numberButton: {
//     flex: 1,
//     paddingVertical: 12,
//     marginHorizontal: 5,
//     borderRadius: 12,
//     backgroundColor: "#4caf50",
//     alignItems: "center",
//   },
//   numberText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//   }, 
// });

import { StyleSheet } from "react-native";

export const colors = {
  primary: "#ff3d00",      // neonowy pomarańczowy
  secondary: "#00e5ff",    // neonowy niebieski
  accent: "#ffd600",       // neonowy żółty
  background: "#1a1a2e",   // ciemne tło
  card: "#162447",          // ciemniejsze karty
  textPrimary: "#fff",
  textSecondary: "#f0f0f0",
  error: "#ff1744",
  success: "#00c853",
};

export const globalStyles = StyleSheet.create({
  timerBox: { alignItems: "center", marginBottom: 20 },
  timer: { fontSize: 40, fontWeight: "bold" },
  option: { fontSize: 18, padding: 8, borderRadius: 8, marginVertical: 3, textAlign: "center", backgroundColor: "#e0e0e0" }, 
  selected: { fontSize: 18, fontWeight: "bold", padding: 8, borderRadius: 8, marginVertical: 3, textAlign: "center", backgroundColor: "#4caf50", color: "#fff" },
  backCard: { position: "absolute", top: 0, backgroundColor: "#ffe", justifyContent: "center", alignItems: "center", width: 280, height: 160, borderRadius: 16 },
  impostor: { color: "#e53935", fontWeight: "bold" },
  word: { color: "#43a047", fontWeight: "bold" },
  voteButton: {
    padding: 8,
    margin: 5,
    backgroundColor: "#eee",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#aaa",
    textAlign: "center",
  },
  resultBox: {
    marginTop: 10,
    alignItems: "center",
  },
    // modal
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    width: 300,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  // kontenery
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 20,
    paddingBottom: 20,
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  // teksty
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: colors.accent,
    textShadowColor: "#ff3d00",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 18,
    color: colors.secondary,
    textAlign: "center",
    marginBottom: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: colors.textPrimary,
  },
  desc: {
    textAlign: "center",
    marginBottom: 20,
    color: colors.textSecondary,
  },
  timer: {
    fontSize: 42,
    fontWeight: "bold",
    color: colors.primary,
  },
  playerName: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.textPrimary,
  },
  winner: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    color: colors.success,
  },
  hint: {
    marginTop: 10,
    fontStyle: "italic",
    color: colors.accent,
  },
  impostor: {
    color: colors.error,
    fontWeight: "bold",
    textShadowColor: colors.error,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  word: {
    color: colors.success,
    fontWeight: "bold",
    textShadowColor: colors.success,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },

  // przyciski
  startButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: colors.accent,
    shadowOpacity: 0.8,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  startText: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: "bold",
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
    backgroundColor: colors.secondary,
    alignItems: "center",
    marginVertical: 6,
    shadowColor: colors.accent,
    shadowOpacity: 0.7,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  buttonText: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "bold",
  },
  nextButton: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 28,
    backgroundColor: colors.primary,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: colors.accent,
    shadowOpacity: 0.8,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  // inputy
  input: {
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.card,
    marginVertical: 8,
    color: colors.textPrimary,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  label: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  // karty / boxy
  cardContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: 14,
  },
  card: {
    width: 300,
    height: 160,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 18,
    shadowColor: colors.accent,
    shadowOpacity: 0.8,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  backCard: {
    position: "absolute",
    top: 0,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    width: 300,
    height: 160,
    borderRadius: 18,
    shadowColor: colors.primary,
    shadowOpacity: 0.8,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  cardText: {
    fontSize: 22,
    textAlign: "center",
    color: colors.textPrimary,
  },
  playerCard: {
    padding: 14,
    marginVertical: 6,
    backgroundColor: colors.card,
    borderRadius: 12,
    shadowColor: colors.accent,
    shadowOpacity: 0.6,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  // specjalne układy
  impostorControl: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },

  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  numberAdjustRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  numberButton: {
    flex: 1,
    paddingVertical: 14,
    marginHorizontal: 6,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: "center",
    shadowColor: colors.accent,
    shadowOpacity: 0.8,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  numberText: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "bold",
  },
});

// import { StyleSheet } from "react-native";

// export const colors = {
//   primary: "#FF00FF",       // neon fuksja – główne akcje, start gry, dalej
//   secondary: "#00FFFF",     // neon turkus – dodawanie graczy, zestawy słów
//   accent: "#FFFF33",        // neon żółty – zaznaczenia, podpowiedzi
//   background: "#1a1a2e",   // ciemny granat – główne tło
//   card: "#2e2e50",          // ciemniejszy fiolet – karty i listy
//   textPrimary: "#FFFFFF",   // biały – główny tekst
//   textSecondary: "#CCCCCC", // jasny szary – opisy i etykiety
//   error: "#FF3131",         // neon czerwony – przyciski usuwania / błędy
//   success: "#00FF00",       // neon zielony – sukcesy, punkty
// };

// export const globalStyles = StyleSheet.create({
//   // kontenery
//   container: {
//     flex: 1,
//     padding: 20,
//     alignItems: "center",
//     justifyContent: "flex-start",
//     backgroundColor: colors.background,
//   },
//   safeArea: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     backgroundColor: colors.background,
//   },
//   content: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },

//   // teksty
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     marginBottom: 20,
//     textAlign: "center",
//     color: colors.primary,
//     textShadowColor: "#000",
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 4,
//   },
//   subtitle: {
//     fontSize: 18,
//     color: colors.textSecondary,
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: colors.textSecondary,
//     marginVertical: 8,
//   },
//   hint: {
//     marginTop: 10,
//     fontStyle: "italic",
//     color: colors.accent,
//   },
//   cardText: {
//     fontSize: 22,
//     textAlign: "center",
//     color: colors.textPrimary,
//   },

//   // przyciski
//   button: {
//     paddingVertical: 12,
//     paddingHorizontal: 25,
//     borderRadius: 12,
//     alignItems: "center",
//     marginVertical: 5,
//     shadowColor: "#000",
//     shadowOpacity: 0.4,
//     shadowRadius: 8,
//     elevation: 5,
//   },
//   buttonPrimary: {
//     backgroundColor: colors.primary,
//   },
//   buttonSecondary: {
//     backgroundColor: colors.secondary,
//   },
//   buttonAccent: {
//     backgroundColor: colors.accent,
//   },
//   buttonError: {
//     backgroundColor: colors.error,
//   },
//   buttonText: {
//     color: colors.textPrimary,
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   nextButton: {
//     marginTop: 20,
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 12,
//     backgroundColor: colors.primary,
//     alignItems: "center",
//   },

//   // inputy
//   input: {
//     borderWidth: 1,
//     borderColor: colors.accent,
//     padding: 10,
//     borderRadius: 8,
//     backgroundColor: colors.card,
//     color: colors.textPrimary,
//     marginVertical: 8,
//   },

//   // karty / boxy
//   cardContainer: {
//     width: "100%",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   card: {
//     width: 280,
//     height: 160,
//     backgroundColor: colors.card,
//     justifyContent: "center",
//     alignItems: "center",
//     borderRadius: 16,
//     shadowColor: colors.primary,
//     shadowOpacity: 0.6,
//     shadowRadius: 10,
//     elevation: 6,
//   },
//   backCard: {
//     position: "absolute",
//     top: 0,
//     backgroundColor: colors.card,
//     justifyContent: "center",
//     alignItems: "center",
//     width: 280,
//     height: 160,
//     borderRadius: 16,
//   },
//   playerCard: {
//     padding: 12,
//     marginVertical: 4,
//     backgroundColor: colors.card,
//     borderRadius: 10,
//     shadowColor: colors.secondary,
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//     elevation: 3,
//   },

//   // kolorowanie ról
//   impostor: { color: colors.error, fontWeight: "bold" },
//   word: { color: colors.success, fontWeight: "bold" },

//   // układy
//   switchContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     marginVertical: 10,
//   },
//   numberAdjustRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginVertical: 10,
//   },
//   numberButton: {
//     flex: 1,
//     paddingVertical: 12,
//     marginHorizontal: 5,
//     borderRadius: 12,
//     alignItems: "center",
//     backgroundColor: colors.error,
//   },
//   numberText: {
//     color: colors.textPrimary,
//     fontSize: 18,
//     fontWeight: "bold",
//   },
// });
