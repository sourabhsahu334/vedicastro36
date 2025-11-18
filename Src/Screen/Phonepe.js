import SHA256 from 'crypto-js/sha256';
import { Buffer } from 'buffer'; // Use this in React Native if not already included
import PhonePePaymentSDK from 'react-native-phonepe-pg';
import axios from 'axios';

export const startpay = async (amount) => {
  const merchantIdtransid = new Date().getTime().toString(); 
  const merchantId = 'M228TNLSRYR14';
  const json = {
    merchantId: "M228TNLSRYR14",
    merchantTransactionId: merchantIdtransid,
    merchantUserId: "MUID123",
    amount: Number(amount) * 100,
    callbackUrl: "https://webhook.site/217750d7-7e49-4e5c-acc5-ada82a8b5397",
    mobileNumber: "9999999999",
    paymentInstrument: {
      type: "PAY_PAGE"
    }
  };

  // Base64 encoding using Buffer
  const body = Buffer.from(JSON.stringify(json)).toString('base64');
  const timestamp = Date.now().toString();
  const dataToHash = body + "/pg/v1/pay" + "6548d111-8868-4641-a759-4f29f5fb82a6";
  const stringToHash = `/pg/v1/status/${merchantId}/${merchantIdtransid}${"6548d111-8868-4641-a759-4f29f5fb82a6"}`;
  
  // Calculate checksum
  const checksum = SHA256(dataToHash).toString() + "###" + 1;
  console.log("Generated checksum:", checksum);

  const MAX_RETRIES = 5;
  let retryCount = 0;

  const makePaymentRequest = async () => {
    try {
      // Start payment transaction
      const paymentResult = await PhonePePaymentSDK.startTransaction(
        body,
        checksum,
        "com.VaidicAstro",
        "https://play.google.com/store/apps/details?id=com.VaidicAstro&hl=en"
      );
      console.log("Payment success:", paymentResult);

      // Prepare status check request options
      const options = {
        method: 'get',
        url: `https://api.phonepe.com/apis/hermes/pg/v1/status/${merchantId}/${merchantIdtransid}`,
        headers: {
          'X-VERIFY': SHA256(stringToHash).toString() + "###" + 1,
          'X-MERCHANT-ID': merchantId,
          'Content-Type': 'application/json',
        },
      };

      // Status check request
      const response = await axios.request(options);
      console.log("Payment status response:", response.data);

      // Check if the payment was successful
      if (response?.data?.code === "PAYMENT_SUCCESS"&&paymentResult?.status!=="FAILURE") {
        return true;
      } else {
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
