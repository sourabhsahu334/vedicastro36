import SHA256 from 'crypto-js/sha256';
import { Buffer } from 'buffer'; // Use this in React Native if not already included
import PhonePePaymentSDK from 'react-native-phonepe-pg';
import axios from 'axios';
import { http } from '../utils/AxiosInstance';
import { Alert } from 'react-native';

export const startpay = async (amount) => {
  const merchantIdtransid = new Date().getTime().toString();
  const merchantId = 'M228TNLSRYR14';

  const MAX_RETRIES = 5;
  let retryCount = 0;

  const makePaymentRequest = async () => {
    try {
      // Start payment transaction
      const formdata = new FormData();
      formdata.append("amount", amount);

      const { data } = await axios.post(
        "https://vaidikworldastrology.com/pg/new.php?action=create-order",
        formdata,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          timeout: 30000, // 30 second timeout
        }
      );
      console.log(data, "ppp")
      // Result: FLOWL8X8K9Z2X9Y1
      const flowId = "FLOW" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 8).toUpperCase();
      const requestbody = {
        orderId: data?.response?.orderId,
        merchantId: merchantId,
        token: data?.response?.token,
        paymentMode: {
          type: 'PAY_PAGE'
        },
      }
      const initResult = await PhonePePaymentSDK.init(
        "PRODUCTION",
        "M228TNLSRYR14",
        flowId,
        true
      );


      console.log("SDK INIT RESULT:", initResult);

      const paymentResult = await PhonePePaymentSDK.startTransaction(
        JSON.stringify(requestbody),
        null
      );
      console.log("Payment success:", paymentResult, data?.mer);

      // Add a small delay to allow server processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Status check request
      const formdata2 = new FormData();
      formdata2.append("orderId", data?.merchantOrderId);



      const response = await axios.post(
        "https://vaidikworldastrology.com/pg/new.php?action=check-order-status",
        formdata2,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          timeout: 30000, // 30 second timeout
        }
      );
      //  const response = await axios.
      console.log("Payment status response:", response.data);
      // Alert.alert(response?.data?.response?.state)
      // Check if the payment was successful
      if (response?.data?.response?.state === "COMPLETED") {
        return { status: response?.data?.response?.state === "COMPLETED", paymentResult: response?.data?.response.paymentDetails?.[0] }
      } else if (response?.data?.response?.state === "PENDING") {
        // Wait a bit more and check once more
        await new Promise(resolve => setTimeout(resolve, 3000));
        const retryResponse = await axios.post(
          "https://vaidikworldastrology.com/pg/new.php?action=check-order-status",
          formdata2,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
            timeout: 30000,
          }
        );
        console.log("Retry payment status:", retryResponse.data);
        return { status: retryResponse?.data?.response?.state === "COMPLETED", paymentResult: retryResponse?.data?.response.paymentDetails?.[0] }
      } else {
        console.log("Payment failed with state:", response?.data?.response?.state);
        return false;
      }

    } catch (error) {
      console.log("Error during payment request:", error);

      if (error.code === "TOO_MANY_REQUESTS" && retryCount < MAX_RETRIES) {
        retryCount++;
        const delay = Math.pow(2, retryCount) * 1000; // Exponential backoff delay
        console.log(`Retrying after ${delay / 1000} seconds (Attempt ${retryCount}/${MAX_RETRIES})...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
        return await makePaymentRequest(); // Retry the request
      } else if (error.code === "TOO_MANY_REQUESTS") {
        console.error("Max retries reached. Too many requests.");
        return false;
      } else {
        console.error("An error occurred that is not related to rate limiting:", error);
        return false;
      }
    }
  };

  // Start the initial payment request
  return await makePaymentRequest();
};
