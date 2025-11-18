import React, { useEffect, useRef, useState } from 'react';
import { View, Button, StyleSheet, Text, TouchableOpacity, Modal, TextInput, ToastAndroid, BackHandler, Alert } from 'react-native';
import { RTCPeerConnection, RTCSessionDescription, RTCIceCandidate, mediaDevices, RTCView } from 'react-native-webrtc';
import io from 'socket.io-client';
import InCallManager from 'react-native-incall-manager';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { RenderIcon } from './RenderIcon';
import { CustomButton } from '../components/CustomButton';
import { globalStyles } from '../utils/GlobalStyles';
import theme from '../utils/theme';
import Global from '../Utilities/Global';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ICE_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun3.l.google.com:19302' },
    { urls: 'stun:stun4.l.google.com:19302' },
    {
      urls: 'turn:relay1.expressturn.com:3478',
      username: 'efUTI8M5L5INDIMTSO',
      credential: 'bW288gea8oLfZ4Cw',
    },
    {
      urls: 'turn:numb.viagenie.ca',
      credential: 'muazkh',
      username: 'webrtc@live.com',
    }
  ],
};

const VideoSocket = ({ route, navigation }) => {
  const [roomId, setRoomid] = useState(route?.params?.roomId);
  const AstrologerId = route?.params?.AstrologerId;
  const [userId ,setUserid]=useState()
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');

  const peerConnection = useRef(null);
  const socketRef = useRef(null);
  const isMounted = useRef(true);

  

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    const initializeConnection = async () => {
      try {
        AsyncStorage.getItem('UserID').then(value => {
          setUserid(value);})

                  socketRef.current = io('https://nodesocket.indutechit.com', {
          reconnection: true,
          reconnectionAttempts: 5,
          reconnectionDelay: 1000
        });

        peerConnection.current = new RTCPeerConnection(ICE_SERVERS);

        // Setup peer connection handlers
        peerConnection.current.onicecandidate = (event) => {
          if (event.candidate) {
            socketRef.current.emit('ice-candidate', { roomId, candidate: event.candidate });
          }
        };

        peerConnection.current.onconnectionstatechange = () => {
          if (isMounted.current) {
            setConnectionStatus(peerConnection.current.connectionState);
          }
        };

        peerConnection.current.ontrack = (event) => {
          if (event.streams && event.streams[0] && isMounted.current) {
            setRemoteStream(event.streams[0]);
          }
        };

        // Setup socket listeners
        const handleOffer = async ({ offer }) => {
          await peerConnection.current.setRemoteDescription(new RTCSessionDescription(offer));
          const answer = await peerConnection.current.createAnswer();
          await peerConnection.current.setLocalDescription(answer);
          socketRef.current.emit('answer', { roomId, answer });
        };

        const handleAnswer = async ({ answer }) => {
          await peerConnection.current.setRemoteDescription(new RTCSessionDescription(answer));
        };

        const handleIceCandidate = ({ candidate }) => {
          peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate));
        };

        const handleUserLeft = () => {
          if (isMounted.current) {
            changecallstatus();
            setRemoteStream(null);
            setModalVisible(true);
          }
        };

        socketRef.current.on('offer', handleOffer);
        socketRef.current.on('answer', handleAnswer);
        socketRef.current.on('ice-candidate', handleIceCandidate);
        socketRef.current.on('user-left', handleUserLeft);

        // Initialize media and signaling
        await startLocalStream();
        socketRef.current.emit('join', roomId);
        await initiateCall();

      } catch (error) {
        console.error('Initialization error:', error);
        ToastAndroid.show('Connection failed', ToastAndroid.SHORT);
      }
    };

    initializeConnection();

    return () => {
      if (peerConnection.current) {
        peerConnection.current.close();
      }
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [roomId]);

  const startLocalStream = async () => {
    try {
      const stream = await mediaDevices.getUserMedia({ video: true, audio: true });
      if (isMounted.current) setLocalStream(stream);
      stream.getTracks().forEach(track => peerConnection.current.addTrack(track, stream));
    } catch (error) {
      console.error('Media devices error:', error);
      ToastAndroid.show('Camera/mic access required', ToastAndroid.SHORT);
    }
  };

  const initiateCall = async () => {
    try {
      const offer = await peerConnection.current.createOffer();
      await peerConnection.current.setLocalDescription(offer);
      socketRef.current.emit('offer', { roomId, offer });
    } catch (error) {
      console.error('Offer creation error:', error);
    }
  };

 useEffect(() => {
    const backAction = () => {
      Alert.alert(
        "End Call",
        "Do you want to end this call?",
        [
          {
            text: "Cancel",
            onPress: () => null,
            style: "cancel",
          },
          {
            text: "Yes",
            onPress: async() => {
              leaveRoom()}
              // await cleanupConnection()
              // navigation.replace()}, // Navigate back if confirmed
          },
        ]
      );
      return true; // Prevents default back action
    };
  
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );
  
    return () => backHandler.remove();
  }, [navigation]);
  const changecallstatus = async () => {
    const { data } = await axios.get(
      Global.BASE_URL +
        `endChat&userId=${userId || 10}&astrologerId=${AstrologerId || 4}&roomId=${roomId || 'txn89667355'}&time=${300-timeLeft}&type=video`,
    );
    console.log(data);
  };

  const leaveRoom = async () => {
    console.log('Leaving room:', roomId);
    changecallstatus();
    socketRef.current.emit('leave', roomId);
    setModalVisible(true);
  };

  const toggleSpeaker = () => {
    setIsSpeakerOn((prev) => !prev);
    InCallManager.setSpeakerphoneOn(!isSpeakerOn);
  };

  const submitReview = async () => {
    try {
      const response = await fetch(`https://example.com/review?room=${roomId}&review=${review}&star=${rating}`);
      ToastAndroid.show('Review Submitted', ToastAndroid.SHORT);
      navigation.replace('Home');
    } catch (error) {
      console.error('Failed to submit review:', error);
      ToastAndroid.show('Review Submission Failed', ToastAndroid.SHORT);
    }
  };

  const handleReconnection = () => {
    console.log('Attempting to reconnect...');
    setTimeout(() => {
      if (peerConnection.current.connectionState !== 'connected') {
        console.log('Reconnecting...');
        startLocalStream();
        joinRoom();
        initiateCall();
      }
    }, 2000);
  };

  // Timer Effect: Start only when video call is fully connected
  useEffect(() => {
    let timer;
    if (connectionStatus === 'connected' && localStream && remoteStream) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      console.log('Timer started: Video call fully connected.');
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [connectionStatus, localStream, remoteStream]);

  // Trigger leaveRoom and balance check
  useEffect(() => {
    const check = async()=>{
      try {
        if (timeLeft <= 0) {
          leaveRoom();
        }
        if (timeLeft === 10) {
          console.log(userId,AstrologerId,timeLeft)
          const { data } = await axios.get(
            Global.BASE_URL +
              `endChat&userId=${userId || 10}&astrologerId=${AstrologerId || 4}&roomId=${roomId || 'txn89667355'}&time=${300-timeLeft}&type=video`,
          );
          fetch(
            Global.BASE_URL +
              `checkBalance&userId=${userId}&astrologerId=${AstrologerId}&time=${timeLeft}`,
          ).then(res => {
            res.json().then(data => {
              console.log(data);
              if (data.response.status === 1) {
                setTimeLeft(timeLeft + 300);
              }
            });
          });
        }
      } catch (error) {
        console.log(error)
      }
    }
    check()
  }, [timeLeft]);

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{`${Math.floor(timeLeft / 60)}:${timeLeft % 60}`}</Text>
      <Text style={styles.connectionStatus}>{connectionStatus}</Text>
      
      {localStream && <RTCView streamURL={localStream.toURL()} style={styles.localStream} />}
      {remoteStream && <RTCView streamURL={remoteStream.toURL()} style={styles.remoteStream} />}
      
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.circleButton} onPress={toggleSpeaker}>
          <RenderIcon 
            iconfrom="MaterialCommunityIcons" 
            iconName={isSpeakerOn ? "speaker-wireless" : "speaker-off"} 
            iconColor='black' 
            iconSize={34}
          />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.circleButton, {backgroundColor:'red'}]} onPress={leaveRoom}>
          <RenderIcon 
            iconfrom="MaterialIcons" 
            iconName='call-end' 
            iconColor='black' 
            iconSize={34}
          />
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Rate Your Call</Text>
            <Text style={styles.modalSubtitle}>How was your experience?</Text>
            
            <View style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => setRating(star)}>
                  <Text style={[styles.star, rating >= star && styles.selectedStar]}>
                    ★
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.input}
              placeholder="Write your review..."
              value={review}
              onChangeText={setReview}
              multiline
            />

            <View style={styles.modalButtonRow}>
              <CustomButton 
                style={{width:'44%'}} 
                text={'Cancel'} 
                onPressfuntion={() => navigation.replace('Home')}
              />
              <CustomButton 
                style={{width:'44%', backgroundColor:'yellow'}} 
                textColor={'black'} 
                text={'Submit'} 
                onPressfuntion={submitReview}
              />
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={modalVisible2}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible2(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={[globalStyles.text]}>Disclaimer</Text>
            <Text style={[globalStyles.text, {fontWeight:'400'}]}>
              For quality and service improvement, your video/voice calls may be recorded.  
              We prioritize your privacy and ensure your data remains secure.
            </Text>

            <View style={styles.modalButtonRow}>
              <CustomButton 
                style={{marginTop:10, backgroundColor:theme.colors.primary}} 
                textColor={'black'} 
                text={'Ok'} 
                onPressfuntion={() => {
                  setModalVisible2(false);
                  setRoomid(route?.params?.roomId);
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    backgroundColor:'black',
    alignItems: 'center',
    paddingVertical:40
  },
  localStream: { 
    width: '10%', 
    height: "15%", 
    position: 'absolute', 
    top: 10, 
    left: 10 
  },
  remoteStream: { 
    width: '100%', 
    height: '70%' 
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 20,
    width: '100%',
  },
  circleButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  timer: { 
    fontSize: 20, 
    margin: 10,
    color:'white'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalSubtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  star: {
    fontSize: 30,
    color: '#ccc',
    marginHorizontal: 5,
  },
  selectedStar: {
    color: '#f5a623',
  },
  input: {
    width: '100%',
    height: 100,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    textAlignVertical: 'top',
    marginBottom: 20,
    color:'black'
  },
  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
});

export default VideoSocket;