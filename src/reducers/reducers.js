import {  useState } from "react";



const reminders = (state = [], action) => {

  const useShareState = () => {


    const [Loading, setLoading] = useState(false);
    const [reload, setReload] = useState(false);
    const [userDetails,setUserDetails]= useState([{
        id: '11',
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        img: '',
        courses: [],
        notifications: [],
        newNotifications: []
      }])

     const serverUrl = 'http://localhost:5000'
    // const serverUrl = 'https://pearllifebackend.onrender.com'

    return {
      Loading, setLoading,
      reload, setReload,
      userDetails,setUserDetails,
      serverUrl

    };
  };
  
  const data = {
    useShareState, 
  };

  return data;
};

export default reminders;
