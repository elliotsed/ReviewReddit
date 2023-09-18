import { View, Text, Button, Linking } from "react-native";
import styles from "../data/mainStyle";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { encode as base64Encode } from 'base-64';


function AuthScreen() {

  const oauthConfig = {
    clientId: 'G9E38hpyZKQNk-cBr95-Jw',
    clientSecret: 'e9UDsS9_CuNZP7FLGNFfWxxNrgx-Nw',
    state: 'testaftertest',
    authorizationUrl: 'https://www.reddit.com/api/v1/authorize',
    tokenUrl: 'https://www.reddit.com/api/v1/access_token',
    redirectUrl: 'exp://10.50.5.192:8081',
    scopes: ['creddits', 'identity', 'read', 'subscribe', 'edit', 'history', 'mysubreddits', 'wikiedit'],
  };

  const [token, setToken] = useState();
  const [refToken, setRefToekn] = useState();

  // Fonction pour récupérer le token d'accès
  const getToken = async (code: any, url: any) => {
    try {
      const response = await fetch(
        "https://www.reddit.com/api/v1/access_token", {
        method: 'POST',
        body: `grant_type=authorization_code&code=${code}&redirect_uri=${url}`,
        headers: {
          Authorization: `Basic ${base64Encode(
            `${oauthConfig.clientId}:${oauthConfig.clientSecret}`
          )}`,
          'Content-type': "application/x-www-form-urlencoded",
        },
      });
      let data = await response.json()
      setToken(data.access_token);
      setRefToekn(data.refresh_token)
      
    } catch (error) {
      console.log(error)
    }
  };



  useEffect(() => {
    // Écoutez les changements d'URL avec Expo's Linking
    const handleDeepLink = async ({ url }) => {
      console.log(url)

      // Vérifier si l'URL contient le code d'autorisation
      if (url && url.includes('code=')) {
        const codeToken = url.split('code=')[1];

        const SplitedCode = codeToken.split("#_")[0]
        console.log(SplitedCode)
        console.log('Code d\'autorisation récupéré :', codeToken);
        console.log('Code d\'autorisation récupéré :', SplitedCode);

        getToken(SplitedCode, oauthConfig.redirectUrl)

        console.log("access token: " + token)
        console.log("refresh_token: " + refToken)

      }
    };

    const redirection = Linking.addEventListener('url', handleDeepLink);

    return () => {
      redirection.remove();
    };
  }, []);

  const startAuthentication = async () => {
    const authUrl = `${oauthConfig.authorizationUrl}?client_id=${oauthConfig.clientId}&response_type=code&state=${oauthConfig.state}&redirect_uri=${oauthConfig.redirectUrl}&duration=permanent&scope=${oauthConfig.scopes}`;
    await Linking.openURL(authUrl)
  };


  return (
    <View style={styles.container}>
      <Button
        onPress={startAuthentication}
        title="LOGIN"
        color="#841584"
        accessibilityLabel="Click here to authenticate yourself"
      />
      <Text>authentication page</Text>
    </View>
  );
}

export default AuthScreen;
