import { View, Text, TouchableOpacity, Image, ImageBackground} from "react-native";
import react, { useEffect, useState } from 'react';
import moment from 'moment';
import auth from './authScreen'

import styles from "../data/mainStyle";

function ProfilScreen({ navigation }) {

  const [user, setUser] = useState();

  useEffect(() => {
    async function fetchProfile() {
      const response = await fetch("https://oauth.reddit.com/api/v1/me", {
        method: "GET",
        headers: {
          "authorization": "bearer eyJhbGciOiJSUzI1NiIsImtpZCI6IlNIQTI1NjpzS3dsMnlsV0VtMjVmcXhwTU40cWY4MXE2OWFFdWFyMnpLMUdhVGxjdWNZIiwidHlwIjoiSldUIn0.eyJzdWIiOiJ1c2VyIiwiZXhwIjoxNjk1MTQxOTQyLjQ1NDc4OCwiaWF0IjoxNjk1MDU1NTQyLjQ1NDc4OCwianRpIjoiNE51Y0ZyWjM0c2RTNUNLal83YzJ4eDZxYmZLeW5nIiwiY2lkIjoiRzlFMzhocHlaS1FOay1jQnI5NS1KdyIsImxpZCI6InQyX2podDRzNnB1MiIsImFpZCI6InQyX2podDRzNnB1MiIsImxjYSI6MTY5NDQzODI2NjM5Niwic2NwIjoiZUp5S1Z0SlNpZ1VFQUFEX193TnpBU2MiLCJmbG8iOjl9.fTbDqbQgNVbHTRXapliauXLEdgtLwNtEtAGrj-q6mZ_AmTnXcTK47upjTHaB8Z6E6yyg-OP_mejYrVvl7L3xZalvW0mPrlxzoy_pjP1ufPPmCP8hMOvLA0vJ4KX-Smp2oDQJB1g5KinfYvgbIFE1fPG5ob_wruILiDIxNgcYllixtbQsV-ViiMKb1OdSMgewFypiaJFWENtB8d6VHEpuJh-ehXVp-8JjiKYbVTI5IP9n75Oc33PgkGyf4Sd7o5C7_PBGKEN1Rqp59uqk3ZnSgRxARp7McFgO-ySzpiWuYX1IjQJrQV5TatuNtqGpXRykCwWA2g0JHoecF-Rigt-uzA"
        }
      });
      const data = await response.json()
      setUser(data)
      console.log(user)
    }

    fetchProfile()
  }, [])



  return (
    <View style={styles.container}>

      {user ? ( // Vérifier si user est défini
        <View style={styles.header}>
          <Image source={{ uri: user.subreddit.icon_img }} style={styles.profileImage} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>Créé le {moment(user.created * 1000).format('DD-MM-YYYY à HH:mm:ss')}</Text>
          <Text style={styles.bio}>{user.subreddit.public_description}</Text>
          <Text style={styles.bio}>{user.total_karma} karma</Text>
          <Text style={styles.bio}>{user.subreddit.subscribers} followers</Text>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Text style={styles.editButtonText}>Modifier le profil</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text>Loading...</Text> // Afficher un indicateur de chargement si user n'est pas encore défini
      )}

    </View>
  );
}





export default ProfilScreen;
