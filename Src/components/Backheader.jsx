import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import MaterialCommunityIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { globalStyles } from '../../utils/GlobalStyles';
import theme from '../../utils/theme';
import { RenderIcon } from './RenderIcon';

class Pagebackheader extends PureComponent {
  render() {
    const { navigation, name,onPress } = this.props;

    return (
     <View style={{height:50,flexDirection:"row",backgroundColor:"white",width:'100%',paddingHorizontal:15,paddingTop:10}}>
                {/* <Image style={{height:50,width:50}} source={require("../../assets/OIP.jpeg")}/> */}
                <TouchableOpacity style={{marginRight:10}} onPress={()=>onPress?onPress():navigation?.goBack()}>
                <View style={{height:30,width:30,borderRadius:30,justifyContent:'center',alignItems:'center',backgroundColor:theme.colors.primaryOpacity}}>
                <RenderIcon styles={{}} iconName={'arrow-back'} iconfrom={'Ionicons'} iconSize={20} iconColor={theme.colors.primary}/>

                </View>
                </TouchableOpacity>
                <Text style={[globalStyles.text,{fontSize:20,fontWeight:"normal",marginRight:'auto',}]}>{name}</Text>
                {/* <Text style={{color:"black",fontSize:20,marginVertical:30}}>Digital PHED</Text> */}
     </View>
    );
  }
}

export default Pagebackheader;
