import { View, Text } from 'react-native'
import React from 'react'
import ChatScreen from './ChatScreen'

const Chatlist = ({navigation}) => {
  return (
    <View style={{flex:1}}>
      <ChatScreen navigation={navigation} type={'Chat'}/>
    </View>
  )
}

export default Chatlist