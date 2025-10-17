import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons, Entypo, Octicons, FontAwesome } from "@expo/vector-icons";
import { Host } from "react-native-portalize";
import { appColors } from "../constants/colors";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

import {
  CancelEdit,
  GoToEditScreen,
  SaveEditedChanges,
  UserImage,
} from "@src/components/account/utils";

import Home from "@src/screens/home";
import Bills from "../screens/bills";
import Messages from "../screens/message";
import Profile from "../screens/profile";
import Emergency from "../screens/emergency";
import GateAccess from "../screens/gateAccess";
import PaymentHistory from "@src/screens/bills/PaymentHistory";
import UserManagement from "@src/screens/userManagement";
import Account from "@src/screens/account";
import Settings from "@src/screens/settings";
import EditProfile from "@src/components/account/editProfile";
import NotificationsPreferences from "@src/components/settings/notifications";
import Communication from "@src/components/settings/communication";
import Security from "@src/components/settings/security";
import AppPreference from "@src/components/settings/appPreference";
import Support from "@src/components/settings/support";
import NewRequest from "@src/screens/NewRequest";
import UserNotifications from "@src/screens/notifications";
import EmergencyUI from "../screens/emergency";
import ChatRoom from "@src/screens/message/ChatRoom";
import { updateCurrentUser } from "@src/api/user";
import { navigate } from ".";
import { renderIcon } from "@src/components/common/renderIcon";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const CustomTabIcon = ({
  children,
  active,
}: {
  active: boolean;
  children: React.ReactNode;
}) => (
  <View
    style={[
      styles.iconContainer,
      { backgroundColor: active ? appColors.orange : appColors.white },
    ]}
  >
    {children}
  </View>
);

const TabNavigation = () => (
  <Host>
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: appColors.white,
        tabBarLabel: () => null,
        tabBarStyle: styles.tabBarStyles,
        headerTitleAlign: "center",
      }}
    >
      <Tab.Screen
        options={{
          headerShown: false,
          tabBarIcon: ({ size, color, focused }) => (
            <CustomTabIcon active={focused}>
              <Entypo name="home" size={size} color={color} />
            </CustomTabIcon>
          ),
        }}
        name="Home"
        component={Home}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ size, color, focused }) => (
            <CustomTabIcon active={focused}>
              <Octicons name="credit-card" size={size} color={color} />
            </CustomTabIcon>
          ),
        }}
        name="Bills"
        component={Bills}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ size, color, focused }) => (
            <CustomTabIcon active={focused}>
              <Ionicons name="chatbubble-ellipses" size={size} color={color} />
            </CustomTabIcon>
          ),
        }}
        name="Message"
        component={Messages}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ size, color, focused }) => (
            <CustomTabIcon active={focused}>
              <FontAwesome name="user" size={size} color={color} />
            </CustomTabIcon>
          ),
        }}
        name="Profile"
        component={Profile}
      />
    </Tab.Navigator>
  </Host>
);

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: false,
//     shouldSetBadge: true,
//   }),
// });

const DashboardStack = () => {
  const { height } = useWindowDimensions();
  const [notification, setNotification] =
    useState<Notifications.Notification | null>(null);
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    let mounted = true;

    const setupNotifications = async () => {
      await registerForPushNotificationsAsync();

      notificationListener.current =
        Notifications.addNotificationReceivedListener((notif) => {
          if (mounted) setNotification(notif);
        });

      responseListener.current =
        Notifications.addNotificationResponseReceivedListener((response) => {
          const title = response.notification?.request?.content?.title;
          const data = response.notification?.request?.content?.data || {};

          if (!title) return;

          switch (title) {
            case "New Message":
              navigate("ChatRoom", {
                chatId: data.chatId,
                recipientId: data.recipientId,
              });
              break;
            case "Alert":
              navigate("UserNotifications", { alert: true, item: data });
              break;
            case "Complaint":
              navigate("Message", { complaint: true, item: data });
              break;
            default:
              navigate("UserNotifications", {});
          }
        });
    };

    setupNotifications();

    return () => {
      mounted = false;
      if (notificationListener.current) {
        // Notifications.removeNotificationSubscription(notificationListener.current);
        Alert.alert("zreturn a message");
      }
      if (responseListener.current) {
        // Notifications.removeNotificationSubscription(responseListener.current);
        Alert.alert("zreturn a message");
      }
    };
  }, []);

  async function registerForPushNotificationsAsync() {
    try {
      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("default", {
          name: "default",
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: "#FF231F7C",
        });
      }

      if (!Device.isDevice) {
        console.log("Must use physical device for Push Notifications");
        return;
      }

      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== "granted") {
        console.warn("Notification permissions not granted");
        return;
      }

      const token = (await Notifications.getExpoPushTokenAsync()).data;
      await updateCurrentUser({ pushNotificationsToken: token });
      return token;
    } catch (err) {
      console.error("Error registering for notifications:", err);
      return;
    }
  }

  return (
    <Host>
      <Stack.Navigator>
        <Stack.Screen
          name="Main"
          component={TabNavigation}
          options={{ headerShown: false }}
        />

        {/* All other screens */}
        <Stack.Group screenOptions={{ headerTitleAlign: "center" }}>
          <Stack.Screen
            name="Emergency"
            component={EmergencyUI}
            options={{
              title: "Emergency",
              headerTintColor: appColors.black,
            }}
          />

          <Stack.Screen
            name="ChatRoom"
            component={ChatRoom}
            options={{
              title: "Chat",
              headerTintColor: appColors.black,
            }}
          />

          <Stack.Screen
            name="GateAccess"
            component={GateAccess}
            options={{
              title: "Gate Access",
              headerTintColor: appColors.black,
            }}
          />

          <Stack.Screen
            name="newrequest"
            component={NewRequest}
            options={{
              title: "New Request",
              headerTintColor: appColors.black,
            }}
          />

          <Stack.Screen
            name="PaymentHistory"
            component={PaymentHistory}
            options={{ title: "Payment History" }}
          />

          <Stack.Screen
            name="UserNotifications"
            component={UserNotifications}
            options={{ title: "Notifications" }}
          />

          <Stack.Group>
            <Stack.Screen
              name="Account"
              component={Account}
              options={{
                headerStyle: { height: height * 0.15 },
                headerTitle: () => <UserImage />,
                headerRight: () => <GoToEditScreen />,
              }}
            />
            <Stack.Screen
              name="EditProfile"
              component={EditProfile}
              options={{
                title: "Edit Profile",
                headerLeft: () => <CancelEdit />,
                headerRight: () => <SaveEditedChanges />,
              }}
            />
          </Stack.Group>

          <Stack.Screen
            name="UserManagement"
            component={UserManagement}
            options={{ title: "User Management" }}
          />

          {/* PROFILE SETTINGS */}
          <Stack.Group>
            <Stack.Screen name="Settings" component={Settings} />
            <Stack.Screen
              name="Notifications"
              component={NotificationsPreferences}
              options={{ title: "Notifications Preferences" }}
            />
            <Stack.Screen
              name="Communication"
              component={Communication}
              options={{ title: "Communication Preferences" }}
            />
            <Stack.Screen
              name="Security"
              component={Security}
              options={{ title: "Password & Security" }}
            />
            <Stack.Screen
              name="AppPreferences"
              component={AppPreference}
              options={{ title: "App Preferences" }}
            />
            <Stack.Screen
              name="Support"
              component={Support}
              options={{ title: "Help & Support" }}
            />
          </Stack.Group>
        </Stack.Group>
      </Stack.Navigator>
    </Host>
  );
};

const styles = StyleSheet.create({
  tabBarStyles: {
    height: 100,
    paddingBottom: 10,
    backgroundColor: appColors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 0,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 50,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default DashboardStack;
