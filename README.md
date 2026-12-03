# CampusStore — Assignment 1

A static Expo and React Native home screen for browsing campus essentials. This milestone sets up the app shell; the search field and category preview are visual only.

## Run the app

### On an Android phone (recommended)

1. Install **Expo Go** from the Google Play Store.
2. On your computer, open a terminal in this project folder.
3. Run `npm install` if you have not installed the project packages yet.
4. Run `npm start` and leave the terminal open. Expo will show a QR code.
5. Connect your phone and computer to the same Wi-Fi network. Open Expo Go and scan the QR code.
6. Wait for CampusStore to open. If the connection does not work on your Wi-Fi, press `s` in the terminal to switch the Expo connection to Tunnel, then scan the new QR code.

### On an iPhone

1. Install **Expo Go** from the App Store.
2. Run `npm install`, then `npm start` in this project folder.
3. Connect the phone and computer to the same Wi-Fi network, then scan the QR code with the iPhone Camera app. Tap the banner to open it in Expo Go.

## Assignment 1 checklist

- CampusStore name, tagline, and campus location text
- Horizontal brand and campus-picks header row
- Informative search `TextInput` placeholder
- Scrollable “Shop by category” section and introductory text
- Safe-area layout and styles organized with `StyleSheet.create`
- No navigation, product cards, live search, checkout, or backend

## Try it

- Confirm the home screen opens without an error.
- Check the name, tagline, location, search field, and category section.
- Tap the search field to bring up the keyboard. It is a static field in Assignment 1, so typing does not filter anything yet.
- Swipe up and down to confirm the page scrolls.
- If possible, also open it on a smaller phone or emulator and check that the text remains readable.

## Main files

```text
App.tsx       Home screen and styles
app.json      Expo app name and platform settings
index.ts      Registers the React Native app with Expo
package.json  Project scripts and dependencies
```

Assignment directions are in the provided `1.md` brief. The brief itself is not part of the app source.
