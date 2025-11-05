import axios from 'axios';
import { Buffer } from 'buffer';

// API Credentials
const username = 'GISASSET124';
const password = 'a455b0b46a78fb777cf54b23af6203f0';

// Encode credentials in Base64
const basicAuth = Buffer.from(`${username}:${password}`).toString('base64');

// API Base URL
const prodUrl = 'https://www.phed.mp.gov.in/digitalmpphed/gisapi/';

// Proxy Configuration (if required, modify as needed)
const proxyConfig = {
  host: '10.115.203.2', // Proxy host
  port: 8080,            // Proxy port
  protocol: 'http',      // Protocol (use 'https' if your proxy supports it)
};


// Create Axios Instance
export const http = axios.create({
  baseURL: prodUrl,
  headers: {
    'Content-Type': 'multipart/form-data',
    Accept: '*/*',
    Authorization: `Basic ${basicAuth}`,
  },
  proxy: proxyConfig, // Attach proxy configuration
  timeout: 30000, // ⏱ 30 seconds timeout
});

// Request Interceptor
http.interceptors.request.use(
  (config) => {
    console.log('Request Config:', config?.url,config?.data,config?.params); // Log request configuration
    return config;
  },
  (error) => {
    console.error('Request Error:', error); // Log request error
    return Promise.reject(error);
  }
);

// Response Interceptor
http.interceptors.response.use(
  (response) => {
    // console.log('Response Data:', response.data); // Log response data
    return response;
  },
  (error) => {
    console.error('Response Error:', error); // Log response error
    return Promise.reject(error);
  }
);

// Example function to make an API call using Axios
// const fetchData = async () => {
//   try {
//     const response = await http.get('/get-gp'); // Change to actual API endpoint
//     console.log('API Response:', response.data);
//   } catch (error) {
//     console.error('Error Fetching Datax:', error);
//   }
// };
// fetchData()

// export default http;
