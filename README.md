# Party Impostor Game

This is a party game app built with **React Native** and **Expo Router**. It’s designed for casual gatherings and is inspired by social deduction games.

## Game Concept

Players receive a secret word, except for one player – the **Impostor** – who does not know the word. The goal of the game is:

- **For regular players:** Identify the Impostor based on how they talk about the word.
- **For the Impostor:** Blend in and pretend you know the secret word.

### Gameplay Flow

1. **Start Screen:** Launch the game and configure settings.
2. **Lobby:** Players enter their names and game settings (number of impostors, round time, etc.).
3. **Role Assignment:** Each player is assigned a role:
   - Regular player → receives the secret word
   - Impostor → does **not** know the word
4. **Discussion Round:** Players take turns giving clues or talking about the word. The Impostor must try to convince others they know it.
5. **Voting:** After the discussion time ends, players vote on who they think the Impostor is.
6. **Round Results:** The game reveals the Impostor and optionally starts a new round.

---

## Features

- Random role and secret word assignment
- Timer for discussion rounds
- Voting system to identify the Impostor
- Supports multiple rounds
- Works on Android, iOS, and Web via Expo

---


## Notes

* The game logic ensures the Impostor is randomly selected each round.
* Players can configure round time and number of impostors.
* The UI uses **React Native** components with minimal styling for clarity and speed of play.

---

## Installation & Running

1. Clone the repository:
   ```bash
   git clone <impostor-game>
   cd <impostor-game>
   ```

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

4. Scan the QR code to play on your device or open a simulator/emulator.


## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

