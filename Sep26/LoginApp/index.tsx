import React, {useState} from 'react';
import {View, Text, TextInput, Pressable} from 'react-native';
export default function App()
{
  const[username, setUsername] = useState('');
  const[password, setPassword] = useState('');
  const[message, setMessage] = useState('');

  function login()
  {
    if(username=="" || password=="")
    {
      setMessage("Please enter all fields");
    }
    else if(username=='admin' && password =='123')
    {
      setMessage("Login successful");
    }
    else
    {
      setMessage("Invalid username/password");
    }
  }
  return(
    <View style={{padding:100}}>
      <Text style={{fontSize:24}}>User Login</Text>
      <Text>Username</Text>
      <TextInput
          placeholder='Enter username'
          style={{borderWidth:1, padding:10}}
          onChangeText={setUsername}/>
      <Text>Password</Text>
      <TextInput
          placeholder='Enter password'
          style={{borderWidth:1, padding:10}}
          onChangeText={setPassword}
          secureTextEntry={true}/>
      <Pressable
            onPress={login}
            style={{backgroundColor:'blue',padding:10, marginTop:15}}>
            <Text style={{color:'white', textAlign:'center'}}>Login</Text>
      </Pressable>

      <Text style={{marginTop:15, fontSize:15}}>{message}</Text>
    </View>
  );
}

