// import React, {useEffect, useRef} from 'react';
// import {View, StyleSheet, BackHandler, Alert} from 'react-native';
// import {
//   ZegoUIKitPrebuiltCall,
//   ONE_ON_ONE_VOICE_CALL_CONFIG,
// } from '@zegocloud/zego-uikit-prebuilt-call-rn';
// import {useNavigation} from '@react-navigation/native';

// const VoiceCall = ({navigation, route}) => {
//   const {RoomId, AstrologerId, name} = route.params;
//   const prebuiltRef = useRef();

//   return (
//     <>
//       <View style={styles.container}>
//         <ZegoUIKitPrebuiltCall
//           ref={prebuiltRef}
//           appID={158492876}
//           appSign={
//             '71371c39c64e83dcd661099713c5db6fda00a41366158f0253f6abbca5b044cf'
//           }
//           userID={AstrologerId}
//           userName={`Astro`}
//           callID={RoomId}
//           config={{
//             ...ONE_ON_ONE_VOICE_CALL_CONFIG,
//             onOnlySelfInRoom: () => {
//               navigation.navigate('Home');
//             },
//             onHangUp: () => {
//               navigation.navigate('Home');
//             },

//             durationConfig: {
//               isVisible: true,
//               onDurationUpdate: duration => {
//                 if (duration === 5 * 60) {
//                   prebuiltRef.current.hangUp();
//                 }
//               },
//             },
//           }}
//         />
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default VoiceCall;

import { View, Text } from 'react-native'
import React from 'react'

const VoiceCall = () => {
  return (
    <View>
      <Text>VoiceCall</Text>
    </View>
  )
}

export default VoiceCall
