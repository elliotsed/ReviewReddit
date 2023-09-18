import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  Text,
  Dimensions,
  TouchableHighlight,
} from "react-native";
import { StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
// import Icon from "react-native-fontawesome";
import mainColor from "../constantes/constants";

const SearchComponent = () => {
  const [inputText, setInputText] = useState("");
  const [searchResult, setSearchResult] = useState("");

  const handleSearch = () => {
    setSearchResult(inputText);
  };

  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
      }}
    >
      <TouchableHighlight onPress={() => handleSearch()}>
        <View
          style={{
            borderRadius: 50,
            backgroundColor: "white",
            height: 30,
            width: 30,
            alignItems:"center",
            justifyContent:"center"
          }}
        >
          <Ionicons name="person" />
        </View>
      </TouchableHighlight>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Entrez votre recherche"
          value={inputText}
          onChangeText={(text) => setInputText(text)}
        />
      </View>
      <TouchableHighlight onPress={() => handleSearch()}>
        <View style={styles.searchSubmitButton}>
          {/* <Icon name="alarm" /> */}
        </View>
      </TouchableHighlight>
    </View>
  );
};
var deviceWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  searchRow: {
    backgroundColor: "black",
    justifyContent: "center",
  },
  searchContainer: {
    width: deviceWidth - deviceWidth / 3,
    borderRadius: 50,
    borderBlockColor: "black",
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 10,
    padding: 4,
    height: 35,
  },
  searchInput: {
    flexDirection: "row",
    justifyContent: "space-between",
    margin: 4,
    width: deviceWidth - deviceWidth / 3,
  },
  searchSubmitButton: {
    width: 30,
    height: 30,
    backgroundColor: mainColor,
    borderRadius: 50,
  },
});

export default SearchComponent;
