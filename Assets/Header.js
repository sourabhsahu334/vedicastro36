import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {useContext, useEffect} from 'react';
import Colours from './Colours';
import Family from '../Src/Utilities/Family';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import Entypo from 'react-native-vector-icons/dist/Entypo';
import Search from 'react-native-vector-icons/dist/Ionicons';
import {UserAuthContext} from '../Src/context/UserAuthContext';
import theme from '../Src/utils/theme';
const Header = ({navigation, name}) => {
  const {User, getAstrolgerdata} = useContext(UserAuthContext);
  useEffect(() => {
    getAstrolgerdata(User);
  }, []);

  return (
    <View style={[{backgroundColor:theme.colors.primary}]}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{name}</Text>
        <TouchableOpacity
          onPressIn={() => navigation.navigate('SearchAstrologer')}
          style={[styles.headerWallet]}>

        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Wallet');
          }}
          style={styles.headerIcons}>
          <Text
            style={{
              color: "white",
              fontSize: 14,
              fontFamily: Family.Medium,
            }}>
            <Entypo name="wallet" size={20} color={theme.colors.buttonBG} />
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Create Profile')}
          style={styles.headerIcons}>
          <Icon name="user-o" size={18} color={theme.colors.buttonBG} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    paddingVertical: 15,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    flexDirection: 'row',
  },
  headerText: {
    fontSize: 16,
    color: theme.colors.buttonBG,
    marginLeft: 15,
    fontFamily: Family.Medium,
  },
  headerIcons: {
    marginRight: 12,
  },
  headerWallet: {
    marginLeft: 'auto',
    paddingHorizontal: 10,
    alignItems: 'center',
    borderRadius: 10,
    marginRight: 8,
  },
});
