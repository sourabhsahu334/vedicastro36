import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { globalStyles } from '../utils/GlobalStyles'
import { http } from '../utils/AxiosInstance';
import { navigate } from '../../App';
import theme from '../utils/theme';
import Header from '../Assets/Header';

const PujaCategory = ({ route, navigation }) => {
    const cityId = route?.params?.cityId;
    const [data, setDAta] = useState()
    const fetch = async () => {
        try {
            const { data } = await http.get("/", {
                params: {
                    method: "pujaCategory",
                    cityId: cityId
                }
            })
            console.log(data)
            setDAta(data?.category)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        fetch()
    }, [])

    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>
            <Header name={'Puja category'} />
            <View style={[{ paddingHorizontal: 20, paddingVertical: 20 }]}>
                <FlatList data={data}
                    numColumns={2}

                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={() => navigation.navigate("PujaList", { cityId: route?.params?.cityId, categoryId: item?.pujaCategoryId })} style={[{ width: "49%", alignItems: "center", paddingVertical: 10, paddingHorizontal: 5, backgroundColor: "white", margin: 2, borderRadius: 1 }]}>
                            {item?.icon ?
                                <Image style={{ height: 140, width: "100%", borderRadius: 5, overflow: "hidden", borderWidth: 1.5, borderColor: "white" }} source={{ uri: item?.icon?.replace('pngx', 'png') }} />
                                : <Image style={{ height: 140, width: 100, borderRadius: 5, overflow: "hidden", borderWidth: 1.5, borderColor: "white" }} />
                            }
                            <View style={{ marginLeft: 10 }}>
                                <Text style={[globalStyles.text, { marginTop: 10, fontSize: 14 }]}>{item?.name}</Text>
                            </View>
                        </TouchableOpacity>
                    )} />
            </View>
        </View>
    )
}

export default PujaCategory