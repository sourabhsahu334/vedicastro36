import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { globalStyles } from '../../utils/GlobalStyles';
// import { typography } from '../theme';
import moment from 'moment';
import theme from '../../utils/theme';

const DateComponent = ({ date, setDate, show, setShow, label, maximumDate, style ,placeholder,mode,mandatory}) => {

  const onChange = (event, selectedDate) => {
    if (event.type === 'set') { // Only proceed if the user selected a date
      const currentDate = selectedDate || date || new Date();
      if(mode=='time'){
        setDate(currentDate);
      }
      else{
        setDate(currentDate);
      }
      console.log(currentDate);
      setShow(false)
    } else if (event.type === 'dismissed') { // Dismiss event on cancel
      setShow(false); // Hide the picker without updating the date
    }
  };
  

  const showDatepicker = () => {
    setShow(true);
  };

  return (
    <View style={{ marginTop: 15 }}>
      <Text style={[globalStyles.text, { fontSize: 14,marginBottom: 5 }]}>{label} {mandatory&&<Text style={{color:'red'}}>*</Text>}</Text>
      <TouchableOpacity onPress={showDatepicker} style={{ backgroundColor:'white',borderWidth: 1.5, borderColor: theme.colors.primaryop, width: "100%", borderRadius: 7, height: 40, justifyContent: "center", paddingLeft: 10, ...style }}>
        <Text style={{ opacity: date ? 1 : 0.6 }}>
          {date ? moment(date).format(mode=='time'?'HH:mm':'DD-MM-YYYY') : (placeholder?placeholder:"Select DOB")} 
        </Text>
      </TouchableOpacity>
      {show && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date instanceof Date && !isNaN(date.getTime()) ? date : new Date()}
          mode={mode?mode:"date"}
          is24Hour={true}

          display="spinner"
          onChange={onChange}
          maximumDate={maximumDate}
        />
      )}
    </View>
  );
};

export default DateComponent;
