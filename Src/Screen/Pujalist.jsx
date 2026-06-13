import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { globalStyles } from '../utils/GlobalStyles'
import { http } from '../utils/AxiosInstance';
import { navigate } from '../../App';
import theme from '../utils/theme';
import Header from '../Assets/Header';

const Pujalist = ({ route, navigation }) => {
    const cityId = route?.params?.cityId;
    const [data, setDAta] = useState()
    const [loading, setLoading] = useState(false)
    const fetch = async () => {
        try {
            setLoading(false)
            const { data } = await http.get("/", {
                params: {
                    method: "pujaList",
                    cityId: cityId,
                    categoryId: route?.params?.categoryId
                }
            })
            console.log(data?.myOrder?.length, "pujalist", cityId, route?.params?.categoryId)
            setDAta(data?.myOrder)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }
    useEffect(() => {
        fetch()
    }, [])

    return (
        <View>
            <Header name={'Puja List'} />

            <View style={[globalStyles.container2]}>

                {loading ? <ActivityIndicator size={'large'} /> : <FlatList data={data}
                    ListEmptyComponent={<Text style={[globalStyles.text, { textAlign: 'center', marginTop: 20 }]}>No Puja Available</Text>}
                    contentContainerStyle={{ paddingBottom: 80 }}
                    //  numColumns={2}
                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={() => navigation.navigate("PujaListDetail", { data: { ...item, cityId: cityId } })} style={[globalStyles.box]}>
                            {
                                !item?.icon ?
                                    <Image style={{ height: 60, width: 60, borderRadius: 50, overflow: "hidden", borderWidth: 1.5, borderColor: "white" }} source={require('./puja.png')} />
                                    :
                                    <Image style={{ height: 60, width: 60, borderRadius: 50, overflow: "hidden", borderWidth: 1.5, borderColor: "white" }} source={{ uri: item?.icon }} />

                            }
                            <View style={{ marginLeft: 10 }}>
                                <Text style={[globalStyles.text]}>{item?.name}</Text>
                            </View>
                        </TouchableOpacity>
                    )} />}
            </View>
        </View>
    )
}

export default Pujalist