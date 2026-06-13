import { AppEventsLogger } from 'react-native-fbsdk-next';

const FB_APP_ID = '1505439064490371';

export const logEvent = (eventName, params = {}) => {
  AppEventsLogger.logEvent(eventName, params);
};

export const logPurchase = (amount, currency = 'INR', params = {}) => {
  AppEventsLogger.logPurchase(amount, currency, params);
};

export const logViewContent = (contentId, contentType, params = {}) => {
  AppEventsLogger.logEvent('ViewContent', {
    fb_content_id: contentId,
    fb_content_type: contentType,
    ...params,
  });
};

export const logSearch = (searchString, params = {}) => {
  AppEventsLogger.logEvent('Search', {
    fb_search_string: searchString,
    ...params,
  });
};

export const logInitiateCheckout = (params = {}) => {
  AppEventsLogger.logEvent('InitiateCheckout', params);
};

export const logCompleteRegistration = (params = {}) => {
  AppEventsLogger.logEvent('CompleteRegistration', params);
};

export const logAddToCart = (contentId, contentType, price, currency = 'INR', params = {}) => {
  AppEventsLogger.logEvent('AddToCart', {
    fb_content_id: contentId,
    fb_content_type: contentType,
    fb_price: price,
    fb_currency: currency,
    ...params,
  });
};
