import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { globalStyles } from '../../utils/GlobalStyles';
import { RenderIcon } from './RenderIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';

class PageHeader2 extends PureComponent {
  render() {
    const { navigation, name } = this.props;

    const handleLogout = (navigation) => {
      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Yes, Logout',
            style: 'destructive',
            onPress: async () => {
              try {
                await AsyncStorage.clear();
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'Splash' }],
                });
              } catch (e) {
                console.log('Logout error:', e);
              }
            },
          },
        ],
        { cancelable: true }
      );
    };

    return (
      <SafeAreaView style={{ backgroundColor: '#d0e6fa' }}>
        <View
          style={{
            height: 55,
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#d0e6fa',
          }}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <RenderIcon
              iconName="arrow-left-thick"
              iconSize={24}
              iconfrom="MaterialCommunityIcons"
              iconColor="black"
            />
          </TouchableOpacity>

          <View style={{ marginLeft: 10 }}>
            <Text
              style={[
                globalStyles.text,
                { fontSize: 17, color: 'black', fontWeight: 'bold' },
              ]}
            >
              {name}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

export default PageHeader2;
