import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  header: {
    alignItems: 'center',

  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  username: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 16,
  },
  bio: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  editButton: {
    backgroundColor: '#007AFF', // Couleur bleue par défaut d'iOS
    padding: 10,
    borderRadius: 8,
    width: 250
  },
  editButtonText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
  },
  imageBack: {
    flex: 1,
    width: 400,
    height: 200,
    justifyContent: 'center'
  },
});

export default styles;