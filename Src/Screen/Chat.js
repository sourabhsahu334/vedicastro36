import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Image,
  TextInput,
  AppState,
  Alert,
  BackHandler,
  ToastAndroid,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import React, { useState, useCallback, useEffect, useRef } from 'react';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colours from '../Assets/Colours';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import Family from '../Utilities/Family';
import Global from '../Utilities/Global';
import { ClockIcon } from 'react-native-heroicons/outline';
import { io } from 'socket.io-client'; // Import socket.io-client
import { RenderIcon } from './RenderIcon';
import theme from '../utils/theme';
import BackgroundTimer from 'react-native-background-timer'; // Import Background Timer

import { globalStyles } from '../utils/GlobalStyles';

// Create socket instance
const socket = io('https://nodesocket.indutechit.com/');

const Chat = ({ navigation, route }) => {
  const AstrologerId = route?.params?.AstrologerId || 4;
  const RoomId = route.params?.RoomId || "roomid1256";
  const [messages, setMessages] = useState([]);
  const [userID, setUserID] = useState();
  const [Rating, setRating] = useState(0);
  const [modal, setmodal] = useState(false);
  const [CurrentTime, setCurrentTime] = useState(0);
  const [isInputDisabled, setisInputDisabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [Data, setData] = useState([]);
  const [Review, setReview] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [astrolgoer, setastrologer] = useState();
  const [inputText, setInputText] = useState('');

  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    // Connect to the server and join the chat room
    socket.emit('join', RoomId);

    // Listen for typing events in the room
    socket.on('typing', ({ roomId, isTyping }) => {
      if (roomId === RoomId) {
        setIsTyping(isTyping);
      }
    });

    return () => {
      // Clean up listeners when the component unmounts
      socket.off('typing');
      socket.emit('leave', RoomId);
    };
  }, [RoomId]);

  const handleSend = (newMessages = []) => {
    setMessages((prevMessages) => [...prevMessages, ...newMessages]);
    socket.emit('stop-typing', RoomId); // Notify the room that typing has stopped
  };

  const handleTyping = (text) => {
    setInputText(text);
    if (text.length > 0) {
      socket.emit('typing', RoomId); // Notify the room that typing has started

      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Stop typing after 2 seconds of no input
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('stop-typing', RoomId);
      }, 2000);
    } else {
      socket.emit('stop-typing', RoomId); // Notify the room that typing has stopped
    }
  };

  useEffect(() => {
    BackgroundTimer.runBackgroundTimer(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000); // Run every 1 second

    return () => {
      BackgroundTimer.stopBackgroundTimer(); // Stop the timer when unmounting
    };
  }, []);

  useEffect(() => {
    if (timeLeft == 60) {
      fetch(
        Global.BASE_URL +
        `checkBalance&userId=${userID}&astrologerId=${AstrologerId}&time=${CurrentTime}`,
      ).then(res => {
        res.json().then(data => {
          if (data.response.status == 1) {
            setTimeLeft(timeLeft + 300);
            setCurrentTime(CurrentTime + 300);
          } else {
            fetch(
              Global.BASE_URL +
                `endChat&userId=${userID}&astrologerId=${AstrologerId}&roomId=${RoomId}&time=${300 - timeLeft}&type=chat`,
            )
              .then(res => {
                res.json().then(data => {
                  console.log('Data', data);
                });
              })
              .then(() => {
                console.log('chat end');
              });
          }
        });
      });
    }
  }, [timeLeft]);

  useEffect(() => {
    const querySnapshot = firestore()
      .collection('Room')
      .doc(RoomId)
      .collection('Message')
      .orderBy('createdAt', 'desc');

    const unsubscribe = querySnapshot.onSnapshot(snapshot => {
      const allMessage = [];
      snapshot.docs.map(snap => {
        allMessage.push({ ...snap.data(), createdAt: snap.data().createdAt.toDate() });
      });

      if (allMessage.length === 0) {
        // If there are no messages, send a default welcome message
        const welcomeMessage = {
          _id: 'default-welcome',
          text: 'Welcome to Vaidik World Astrology reading your kundli , he will be available soon',
          createdAt: new Date(),
          user: {
            _id: 'vedic-astro',
            name: 'Vedic Astro',
          },
        };

        firestore()
          .collection('Room')
          .doc(RoomId)
          .collection('Message')
          .add(welcomeMessage);
      }

      setMessages(allMessage);
    });

    return () => unsubscribe();
  }, [RoomId]);

  const submitReview = async () => {
    const response = await fetch(
      Global.BASE_URL +
      `reviewAdd&room=${RoomId}&review=${Review}&star=${Rating}`,
    );
    const data = response.json();
    ToastAndroid.show('Review Submitted', ToastAndroid.SHORT);
    navigation.replace('Home');
  };

  if (timeLeft == 0) {
    firestore().collection('Room').doc(RoomId).set({
      chatStatus: 'completed',
    });
  }

  const StopChat = async () => {
    fetch(
      Global.BASE_URL +
      `endChat&userId=${userID}&astrologerId=${AstrologerId}&roomId=${RoomId}&time=${300 - timeLeft}`,
    ).then(res => {
      res.json().then(val => {
        if (val.response.status == 1) {
          firestore().collection('Room').doc(RoomId).set({
            chatStatus: 'completed',
          });
          setisInputDisabled(true);
          setmodal(true);
          setTimeLeft(0);
        }
      });
    });
  };

  useEffect(() => {
    const backAction = () => {
      Alert.alert('Chat Closed', 'Are you want to end this chat', [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        { text: 'YES', onPress: () => StopChat() },
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    fetch(
      Global.BASE_URL +
      `astrologerProfile&astrologerId=${encodeURIComponent(AstrologerId)}`,
    )
      .then(response => response.json())
      .then(responseJson => {
        setastrologer(responseJson.response);
      }).catch((er) => console.log(er, "er"));

    AsyncStorage.getItem('UserID').then(value => {
      setUserID(value);
    });

    const querySnapshot = firestore()
      .collection('Room')
      .doc(RoomId)
      .collection('Message')
      .orderBy('createdAt', 'desc');
    querySnapshot.onSnapshot(snapshot => {
      const allMessage = [];
      snapshot.docs.map(snap => {
        allMessage.push({
          ...snap.data(),
          createdAt: snap.data().createdAt.toDate(),
        });
      });
      setMessages(allMessage);
    });
  }, []);

  useEffect(() => {
    setCurrentTime(CurrentTime + 300);
  }, []);

  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });

    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);


  const renderFooter = () => {
    if (isTyping) {
      return (
        <View style={{ padding: 5, alignItems: 'center' }}>
          <Text style={{ fontStyle: 'italic', color: 'gray' }}>Astrologer is typing...</Text>
        </View>
      );
    }
    return null;
  };

  useEffect(() => {
    firestore()
      .collection('Room')
      .doc(RoomId)
      .onSnapshot(documentSnapshot => {
        if (documentSnapshot.data() !== undefined) {
          const { chatStatus } = documentSnapshot.data();
          if (chatStatus == 'completed') {
            setisInputDisabled(true);
            setmodal(true);
          }
        }
      });
  }, []);

  const onSend = useCallback(() => {
    if (inputText.trim()) {
      const newMessage = {
        _id: Math.random().toString(36).substring(7),
        text: inputText,
        createdAt: new Date(),
        user: {
          _id: userID,
        },
      };
      setMessages((previousMessages) => [...previousMessages, newMessage]);
      firestore()
        .collection('Room')
        .doc(RoomId)
        .collection('Message')
        .add(newMessage);
      setInputText('');
    }
  }, [inputText, userID, RoomId]);

  const fetchUserList = async () => {
    return fetch(
      `https://www.radicalone.co.in/astrobay/api/activity.php?method=myProfiles&astrologerId=${AstrologerId | 4}`,
    )
      .then(response => response.json())
      .then(responseJson => {
        setData(responseJson.response);
      });
  };

  useEffect(() => {
    fetchUserList();
  }, []);

  const renderInputToolbar = () => {
    // Disable the input field if the condition is met
    return isInputDisabled ? (
      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 10,
          paddingHorizontal: 10,
          marginTop: -10,
          padding: 10,
          marginBottom: 30,
        }}>
        <Text style={{ color: 'red', textAlign: 'justify', fontSize: 13 }}>
          This is an automated messages. Chat has been ended .
        </Text>
      </View>
    ) : (
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 10, paddingBottom: (keyboardHeight > 0 && Platform.Version >= 34) ? keyboardHeight + 30 : 40, }}>
        <TextInput
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: 'gray',
            borderRadius: 20,
            paddingHorizontal: 15,
            marginRight: 10,
            minHeight: 40, // Set a minimum height
            color: 'black',
            textAlignVertical: 'top', // Align text to the top
          }}
          placeholder="Type a message"
          value={inputText}
          onChangeText={handleTyping}
          placeholderTextColor={'black'}
          onSubmitEditing={onSend}
          multiline={true} // Enable multiline input
        />

        <TouchableOpacity onPress={onSend}>
          <RenderIcon iconfrom={"MaterialIcons"} iconName={'send'} iconColor={theme.colors.primary} iconSize={20} />
        </TouchableOpacity>
      </View>
    );
  };

  const renderMessage = ({ item }) => {
    const isCurrentUser = item.user._id === userID;
    return (
      <View
        style={{
          alignSelf: isCurrentUser ? 'flex-end' : 'flex-start',
          backgroundColor: isCurrentUser ? theme.colors.primary : 'white',
          borderRadius: 10,
          padding: 10,
          marginVertical: 5,
          marginHorizontal: 10,
          maxWidth: '80%',
        }}>
        <Text style={{ color: isCurrentUser ? 'white' : 'black' }}>{item.text}</Text>
        <Text style={{ fontSize: 10, color: isCurrentUser ? 'white' : 'gray', alignSelf: 'flex-end' }}>
          {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={{ flex: 1 }}

    >

      <View style={[globalStyles.rowflex, { paddingLeft: 15 }]}>
        <Text style={[globalStyles.text]}>{astrolgoer?.profileName}</Text>
        <TouchableOpacity
          onPress={() => StopChat()}
          style={{
            margin: 10,
            backgroundColor: Colours.PrimaryColor,
            paddingHorizontal: 12,
            paddingVertical: 5,
            borderRadius: 5,
            justifyContent: 'center',
          }}>
          <Text
            style={{ color: 'black', fontFamily: Family.Regular, fontSize: 16 }}>
            End Chat
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingBottom: 20 }}>
        {isTyping && <Text style={[globalStyles.text2, { opacity: 0.8 }]}>Typing...</Text>}
        <View
          style={{
            marginLeft: 'auto',
            marginRight: 10,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <ClockIcon
            color={Colours.PrimaryColor}
            size={20}
            style={{ marginHorizontal: 5 }}
          />
          <Text
            style={{
              color: Colours.black,
              marginRight: 8,
              marginTop: -1,
              fontFamily: Family.Regular,
              fontSize: 18,
            }}>
            0{Math.floor(timeLeft / 60)} :{' '}
            {Math.floor(timeLeft % 60) > 9
              ? Math.floor(timeLeft % 60)
              : '0' + Math.floor(timeLeft % 60)}
          </Text>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modal}
            onRequestClose={() => { }}>
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <TouchableOpacity
                  onPress={() => {
                    setmodal(false);
                    setRating(0);
                  }}
                  style={{ position: 'absolute', top: 5, right: 15 }}>
                  <Text
                    style={{
                      color: Colours.TextDarkColour,
                      fontSize: 20,
                      fontWeight: '700',
                    }}>
                    x
                  </Text>
                </TouchableOpacity>
                <Text
                  style={{
                    color: Colours.TextDarkColour,
                    fontSize: 12,
                    fontWeight: '700',
                    marginVertical: 10,
                  }}>
                  Rate {Data.name}
                </Text>
                <Image
                  source={{
                    uri: Data.photo,
                  }}
                  style={{ width: 70, height: 70, borderRadius: 35 }}
                />
                <Text
                  style={{
                    color: Colours.TextDarkColour,
                    fontSize: 15,
                    fontWeight: '700',
                    marginVertical: 10,
                  }}>
                  {Data.name}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignSelf: 'center',
                    justifyContent: 'space-between',
                    width: '60%',
                    marginVertical: 10,
                  }}>
                  <TouchableOpacity onPress={() => setRating(1)}>
                    <Icon
                      name="star"
                      size={30}
                      color={Rating >= 1 ? '#FFB300' : 'gray'}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setRating(2)}>
                    <Icon
                      name="star"
                      size={30}
                      color={Rating >= 2 ? '#FFB300' : 'gray'}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setRating(3)}>
                    <Icon
                      name="star"
                      size={30}
                      color={Rating >= 3 ? '#FFB300' : 'gray'}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setRating(4)}>
                    <Icon
                      name="star"
                      size={30}
                      color={Rating >= 4 ? '#FFB300' : 'gray'}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setRating(5)}>
                    <Icon
                      name="star"
                      size={30}
                      color={Rating >= 5 ? '#FFB300' : 'gray'}
                    />
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    width: '100%',
                    borderRadius: 15,
                    borderWidth: 1,
                    borderColor: 'gray',
                    minHeight: 100,
                    marginVertical: 20,
                    paddingHorizontal: 15,
                  }}>
                  <TextInput
                    placeholderTextColor={Colours.TextGrayColour}
                    placeholder="Describe your Experience (optional)"
                    style={{ fontSize: 12, color: 'gray' }}
                    multiline
                    onChangeText={setReview}
                    value={Review}
                  />
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    width: '95%',
                  }}>
                  <TouchableOpacity
                    style={{
                      backgroundColor: Colours.PrimaryColor,
                      paddingVertical: 8,
                      width: '45%',
                      borderRadius: 5,
                      marginTop: 15,
                    }}
                    onPress={() => navigation.replace('Home')}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: Family.Medium,
                        color: Colours.light,
                        textAlign: 'center',
                      }}>
                      Skip
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      backgroundColor:
                        Rating == 0 ? Colours.GrayColor : Colours.primary,
                      paddingVertical: 8,
                      width: '45%',
                      borderRadius: 5,
                      marginTop: 15,
                    }}
                    disabled={Rating == 0 ? true : false}
                    onPress={submitReview}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: Family.Medium,
                        color: Colours.light,
                        textAlign: 'center',
                      }}>
                      Submit
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      </View>
      <View style={{ flex: 1 }}>
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item._id}
          inverted
          contentContainerStyle={{ paddingBottom: 20, flexGrow: 1 }}
          style={{ flex: 1 }}
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === "android" ? "height" : "padding"}
          keyboardVerticalOffset={0}
        >
          {renderInputToolbar()}
        </KeyboardAvoidingView>
      </View>


    </View>
    // </KeyboardAvoidingView>
  );
};

export default Chat;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginHorizontal: 15,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  textInput: {
    color: 'gray',
    flex: 1,
    fontFamily: Family.Medium,
    paddingHorizontal: 10,
  },
});
