import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

const GroupList = ({ data }) => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.groupItem}>
          <View style={styles.groupContent}>
            <Text style={styles.groupName}>{item.display_name_prefixed}</Text>
            <Text style={styles.subscribers}>{item.subscribers} abonnés</Text>
          </View>
          <Text style={styles.description}>{item.public_description}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  groupItem: {
    backgroundColor: '#F5F5F5', // Nouvelle couleur de fond
    marginVertical: 8,
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  groupContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  groupName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333', // Nouvelle couleur du nom
  },
  subscribers: {
    marginLeft: 8,
    color: '#777',
    fontSize: 14, // Taille de police modifiée
  },
  description: {
    fontSize: 16,
    color: '#555', // Nouvelle couleur de la description
  },
});

export default GroupList;
