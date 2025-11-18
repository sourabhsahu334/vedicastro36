import { View, Text } from 'react-native'
import React from 'react'
import ChatScreen from './ChatScreen'

const Call = ({navigation}) => {
  return (
    <View style={{flex:1}}>
      <ChatScreen navigation={navigation} type={'Call'}/>
    </View>
  )
}

export default Call