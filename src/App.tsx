// import "expo-router/entry"
import { LogBox } from "react-native";

import React, { useEffect, useState } from "react";
import { StyleSheet, Text,View } from "react-native";
import { registerRootComponent } from "expo";
import RootNavigation from "./navigation";
import Toast from "react-native-toast-message";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { User } from "./models/User";
import OnboardingContext from "./context/onboarding";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import RequestContext from "./context/gateRequest";
import ChatContext from "./context/chats";
import io from 'socket.io-client'
import { socketUrl } from "./utils/Base_url";
import { alertNotificationsDummyData, generalNotificationsDummyData } from "@src/constants/data";
import "../global.css";

LogBox.ignoreLogs([]); // show all logs, disable suppression
ErrorUtils.setGlobalHandler((error, isFatal) => {
  console.log("🔥 Global error:", error);
  if (isFatal) {
    alert(`Fatal error: ${error.message}`);
  }
});

export const socket = io(socketUrl, {
  transports: ['websocket'],
});


export default function App() {
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean | null>(null);
  const [color, setColor] = useState<string>("#CECAC3");
  const [login, setLogin] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [frequents, setFrequent] = useState<any>([]);
  const [refetch, setRefetch] = useState<any>(false);
  const [bills, setBills] = useState<any>([]);
  const [chats, setChats] = useState<any>([]);
  const [generalNotifications, setGeneralNotifications] = useState<any[]>(generalNotificationsDummyData);
  const [alertNotifications, setAlertNotifications] = useState<any[]>(alertNotificationsDummyData);
  const [messages, setMessages] = useState<any>([]);
  const [loginDetails, setLoginDetails] = useState<{
    email: string;
    password: string;
  }>({ email: "", password: "" });
  const [changePasswordDetails, setChangePasswordDetails] = useState<{
    email: string;
  }>({ email: "" });
  const [resetPassword, setResetPassword] = useState<{
    email: string;
    initialLogin: boolean;
    code: string;
    newPassword: string;
  }>({
    email: "",
    initialLogin: true,
    code: "",
    newPassword: "",
  });

  useEffect(() => {
    if(currentUser){
      socket.connect();
      // Optionally, listen for a connection event
      socket.on('connect', () => {
        console.log('Connected to WebSocket server', socket.id);
        socket.emit('identify', {userId: currentUser?.id})
      });
  
      return () => {
        // Clean up the socket connection when the app is closed
        socket.disconnect();
      };
    }
  }, [currentUser?.id]);

  return (
    <>
      <OnboardingContext.Provider
        value={{
          currentUser,
          setCurrentUser,
          setIsFirstLaunch,
          isFirstLaunch,
          color,
          setColor,
          login,
          setLogin,
          loginDetails,
          setLoginDetails,
          changePasswordDetails,
          setChangePasswordDetails,
          resetPassword,
          setResetPassword,
          bills,
          setBills,
          alertNotifications,
          setAlertNotifications,
          generalNotifications,
          setGeneralNotifications,
        }}
      >
        <RequestContext.Provider value={{frequents, setFrequent, refetch, setRefetch}}>
        <ChatContext.Provider value={{chats, setChats, messages, setMessages}}>
        <SafeAreaProvider>
          <GestureHandlerRootView>
            <RootNavigation />
          </GestureHandlerRootView>
        </SafeAreaProvider>
        </ChatContext.Provider>
        </RequestContext.Provider>
      </OnboardingContext.Provider>
      <Toast />
      {/* <View>
         <Text style={{ fontSize: 120, color: 'white'}}>Hello</Text>
      </View> */}
    </>
  );
}

registerRootComponent(App);

