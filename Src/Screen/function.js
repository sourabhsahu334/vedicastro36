import axios from "axios";
import { http } from "./utils/AxiosInstance"
import { ToastAndroid } from "react-native";

// import AsyncStorage from "@react-native-async-storage/async-storage";

export const addToCart = async(productid , qty,price)=>{
    try {
        const {data} = await http.get("/",{
            params:{
                method:"addToCart",
                productId:productid,
                qty:qty,
                price:price
            }
        })
         return true ;
    } catch (error) {
        return false
        console.log(error)
    }
}



export const placeOrder = async(productid, price,address_id)=>{
    try {
        const {data} = await http.get("/",{
            params:{
                method:"placeOrder",
                productId:productid,
                qty:1,
                price:price,
                addressId:address_id,
                amount:price,
                mop:"online"
            }
        })
        console.log(data,'sdfs');
         return true ;
    } catch (error) {
        console.log(error)

        return false
    }
}


export const addAdress = async(city,pincode,streetAddress,houseNo,user,name,phone)=>{
    try {
        const {data} = await axios.get(`https://vaidikworldastrology.com/api/activity.php?method=addAddress&userId=${user}&streetAddress=${streetAddress}&city=${city}&pincode=${pincode}&houseNo=${houseNo}&name=${name}&phone=${phone}`)
        console.log(data,"sfd");
        ToastAndroid.show('Successfully added',ToastAndroid.SHORT)

        return data
    } catch (error) {
        console.log(error)

        return false
    }
}


export const viewAdress = async()=>{
    try {
        const {data} = await axios.get("https://vaidikworldastrology.com/api/activity.php/",{
            params:{ method:"viewAddress",userId:1}
        })
        console.log(data,"dfsf");
        return data
    } catch (error) {
        return false
        console.log(error)
    }
}




export const myOrder = async(userid)=>{
    try {
        const {data} = await http.get("/",{
            params:{
                method:"myOrder",
            }
        })
         return data ;
    } catch (error) {
        return false
        console.log(error)
    }
}

export const myCart = async(id)=>{

    try {
        const {data} = await http.get("/",{
            params:{
                method:"myCart",
                userId:1
            }
        });
        console.log(data,"d")
         return data ;
    } catch (error) {
        return false
        console.log(error)
    }
}

export const getcurrentProdQty= (data,id)=>{
    const filter = data?.filter((item)=>item?.productId==id);
    return filter;
}

