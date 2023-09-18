import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";

import HomeScreen from "./views/homeScreen";
import ProfilScreen from "./views/profilScreen";
import AuthScreen from "./views/authScreen";
import PostScreen from "./views/postScreen";
import SubRedditScreen from "./views/subRedditScreen";
import Slider from "./components/Slider";
import DetailPost from "./views/detailPost";
import ScrolledViewExample from "./views/postScreen";
import mainColor from "./constantes/constants";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name == "home") {
              iconName = focused ? "home" : "home-outline";
            } else if (route.name == "profil") {
              iconName = focused ? "person" : "person-outline";
            } else if (route.name == "post") {
              iconName = focused ? "send" : "send-outline";
            } else if (route.name == "subreddit") {
              iconName = focused ? "flag" : "flag-outline";
            } else if (route.name == "auth") {
              iconName = focused ? "log-in" : "log-in-outline";
            } else if (route.name == "detail") {
              iconName = focused
                ? "information-circle"
                : "information-circle-outline";
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
        tabBarOptions={{
          activeTintColor: mainColor,
          inactiveTintColor: "gray",
          style: {
            backgroundColor: "white",
            borderTopWidth: 1,
            borderTopColor: "gray",
          },
          labelStyle: {
            fontSize: 12,
          },
        }}
      >
        <Tab.Screen
          name="home"
          component={HomeScreen}
          options={{ tabBarLabel: "Accueil" }}
        />
        <Tab.Screen
          name="auth"
          component={AuthScreen}
          options={{ tabBarLabel: "Authentification" }}
        />
        <Tab.Screen
          name="profil"
          component={ProfilScreen}
          options={{ tabBarLabel: "Profil" }}
        />
        <Tab.Screen
          name="subreddit"
          component={SubRedditScreen}
          options={{ tabBarLabel: "Subreddits" }}
        />
        <Tab.Screen
          name="post"
          component={PostScreen}
          options={{ tabBarLabel: "Posts" }}
        />
        <Tab.Screen
          name="detail"
          component={DetailPost}
          options={{ tabBarLabel: "Détails" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
