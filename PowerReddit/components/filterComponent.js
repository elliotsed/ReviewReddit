import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import mainColor from "../constantes/constants";

const FilterComponent = () => {
  const [selectedOption, setSelectedOption] = useState("Last");

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.option,
          selectedOption === "Last" && styles.selectedOption,
        ]}
        onPress={()  => handleOptionClick("Last")  }
      >
        <Text style={styles.optionText}>Last</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.option,
          selectedOption === "Hot" && styles.selectedOption,
        ]}
        onPress={() => handleOptionClick("Hot")}
      >
        <Text style={styles.optionText}>Hot</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.option,
          selectedOption === "Best" && styles.selectedOption,
        ]}
        onPress={() => handleOptionClick("Best")}
      >
        <Text style={styles.optionText}>Best</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  option: {
    padding: 10,
  },
  selectedOption: {
    borderBottomWidth: 2,
    borderBottomColor: mainColor,
  },
  optionText: {
    fontWeight: "bold",
    color: mainColor,
  },
});

export default FilterComponent;
