import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {

  useEffect(() => {

    fetch("https://pokeapi.co/api/v2/pokemon?limit=2000", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "X-Custom-Header": "my-app",
        // commenting out this header the response prints in console no problem.
        "Accept-Encoding": "gzip"
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        data.results.forEach((pokemon: any, index: number) => {
          console.log(`${index + 1}. ${pokemon.name}`);
        });
      })
      .catch(error => {
        console.error("Fetch error:", error);
      });
  }, [])


  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
