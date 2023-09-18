// import styles from "../style/mainStyle";

import React, { Component } from "react";
import Icon from "react-native-vector-icons/FontAwesome";
import mainColor from "../constantes/constants";
import SearchComponent from "../components/searchBar";
import FilterComponent from "../components/filterComponent";

import {
  AppRegistry,
  ScrollView,
  View,
  // Image,
  Text,
  Button,
  StyleSheet,
} from "react-native";

import { Dimensions } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

var deviceWidth = Dimensions.get("window").width;

class PostScreen extends Component {
  onPressButton() {
    // console.log(title[8]);
    alert("You clicked the button!");
  }

  render() {
    return (
      <ScrollView>
        <View style={styles.postViewConatainer}>
          <SearchComponent />
          <FilterComponent />
          <ScrollView horizontal={true}>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
            <View style={styles.imageRounded}></View>
          </ScrollView>

          <View style={styles.postStyle}>
            <View>
              <View style={styles.container}>
                <View style={styles.postHeader}>
                  <View style={styles.imageRounded}></View>
                  {/* <Text>Subreddict name</Text> */}
                  <View>
                    <Text style={styles.postName}>Rocamcourt</Text>
                    <Text style={styles.postTime}>
                      <Ionicons name="alarm" style={styles.postTimer} />
                      <Text> 4 month ago</Text>
                    </Text>
                  </View>
                </View>

                <Text style={styles.buttonStyle}>join</Text>
                {/* <View >
              <Button
                onPress={(title) => this.onPressButton({ title })}
                title="join"
                color="#FF3D00"
              />
            </View> */}
              </View>
            </View>
            <View style={styles.postDescription}>
              <Text>
                efiuzoufouzofupfeupeufepfuefiuzoufouzofupfeupeufepfuefiuzoufouzofupfeupeu
                fepfuefiuzoufouzofupfeupeufepfuefiuzoufouzofupfeupeufepfu
              </Text>
            </View>
            <View style={styles.postImage}></View>
            <View style={styles.alignItemCenter}>
              <View style={styles.iconContainer}>
                <Icon name="comment" size={15} style={styles.IconStyle}>
                  {" "}
                  <Text style={styles.postIconText}>255 comments</Text>
                </Icon>
                <Icon name="gift" size={15} style={styles.IconStyle}>
                  {" "}
                  <Text style={styles.postIconText}>Award</Text>{" "}
                </Icon>
                <Icon name="share" size={15} style={styles.IconStyle}>
                  {" "}
                  <Text style={styles.postIconText}>Share</Text>{" "}
                </Icon>
                <Icon name="save" size={15} style={styles.IconStyle}>
                  {" "}
                  <Text style={styles.postIconText}>Save</Text>{" "}
                </Icon>
              </View>
            </View>
          </View>

          <View style={styles.postStyle}>
            <View>
              <View style={styles.container}>
                <View style={styles.postHeader}>
                  <View style={styles.imageRounded}></View>
                  {/* <Text>Subreddict name</Text> */}
                  <View>
                    <Text style={styles.postName}>Rocamcourt</Text>
                    <Text style={styles.postTime}>
                      <Ionicons name="alarm" style={styles.postTimer} />
                      <Text> 4 month ago</Text>
                    </Text>
                  </View>
                </View>

                <Text style={styles.buttonStyle}>join</Text>
                {/* <View >
              <Button
                onPress={(title) => this.onPressButton({ title })}
                title="join"
                color="#FF3D00"
              />
            </View> */}
              </View>
            </View>
            <View style={styles.postDescription}>
              <Text>
                efiuzoufouzofupfeupeufepfuefiuzoufouzofupfeupeufepfuefiuzoufouzofupfeupeufepfuefiuzoufouzofupfeupeufepfuefiuzoufouzofupfeupeufepfu
              </Text>
            </View>
            <View style={styles.postImage}></View>
            <View style={styles.alignItemCenter}>
              <View style={styles.iconContainer}>
                <Icon name="comment" size={15} style={styles.IconStyle}>
                  {" "}
                  <Text style={styles.postIconText}>255 comments</Text>
                </Icon>
                <Icon name="gift" size={15} style={styles.IconStyle}>
                  {" "}
                  <Text style={styles.postIconText}>Award</Text>{" "}
                </Icon>
                <Icon name="share" size={15} style={styles.IconStyle}>
                  {" "}
                  <Text style={styles.postIconText}>Share</Text>{" "}
                </Icon>
                <Icon name="save" size={15} style={styles.IconStyle}>
                  {" "}
                  <Text style={styles.postIconText}>Save</Text>{" "}
                </Icon>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    );
  }
}
const styles = StyleSheet.create({
  postViewConatainer: {
    padding: 12,
  },
  postStyle: {
    margin: 8,
    backgroundColor: "#fff",
    padding: 8,
    paddingBottom: 18,
    borderWidth: 1,
    borderColor: mainColor,
    boxWithShadow: {
      elevation: 5,
    },
    borderRadius: 4,
    marginBottom: 4,
  },
  alignItemCenter: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  IconStyle: {
    color: mainColor,
  },
  iconContainer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    width: deviceWidth - deviceWidth / 6,
    paddingTop: 15,
    paddingBottom: 5,
    color: "white",
  },
  postHeader: {
    alignItems: "center",
    flexDirection: "row",
  },
  imageRounded: {
    height: 50,
    width: 50,
    backgroundColor: "#e6e6e6",
    borderRadius: 50,
    borderColor: "black",
    marginRight: 10,
    // position: "absolute"
  },
  postName: {
    fontWeight: "bold",
    color: mainColor,
  },
  postTimer: {
    fontSize: 10,
    fontStyle: "italic",
    color: "black",
  },
  postTime: {
    fontSize: 10,
    fontStyle: "italic",
  },
  postDescription: {
    fontSize: 10,
    fontStyle: "italic",
    color: "#ACACAC",
    margin: 4,
    // paddingLeft: 14,
    // paddingRight: 14,
  },
  postImage: {
    fontSize: 10,
    fontStyle: "italic",
    height: 200,
    backgroundColor: "#e6e6e6",
    marginTop: 5,
    borderRadius: 5,
  },
  postIconText: {
    fontSize: 8,
    fontStyle: "italic",
    color: mainColor,
  },
  container: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 20,
  },
  buttonStyle: {
    height: 25,
    width: 70,
    margin: 8,
    borderRadius: 8,
    flexDirection: "row",
    textAlign: "center",
    justifyContent: "center",
    backgroundColor: mainColor,
    color: "white",
  },
});

AppRegistry.registerComponent("AwesomeProject", () => PostScreen);

export default PostScreen;
