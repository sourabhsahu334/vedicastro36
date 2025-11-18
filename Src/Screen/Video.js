import { View, Text } from 'react-native'
import React from 'react'
import ChatScreen from './ChatScreen'

const Video = ({navigation}) => {
  return (
    <View style={{flex:1}}>
      <ChatScreen navigation={navigation} type={'Video'}/>
    </View>
  )
}

export default Video