'use client'

import {
  Flex,
  Box,
  FormControl,
  FormLabel,
  Input,
  Checkbox,
  Stack,
  Button,
  Heading,
  Text,
  useColorModeValue,
} from '@chakra-ui/react'
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'

export default function Login() {

    const editorNav = useNavigate();
    const [message,setMessage] = useState('');

    const [email,setEmail] = useState('');
    const[password,setPassword] = useState('');

    const gotoEditor = ()=>{

      console.log("email...."+email);
      console.log("password...."+password);

      try{
        axios.get(
          "http://localhost:8080/online/exam/user/find?email="
          +email+"&password="+password).then(
            (res)=>{
console.log("res--->"+res.data);
              if(res.data == true){
                  localStorage.setItem('email', email);
                  editorNav("/editor");
              }
              else{
                setMessage("Credentials are not good");
              }
            }
        );
      }catch(error){
        setMessage("Credentials are not good");
      }

      
       
    }

    function getEmail(event) {
        setEmail(event.target.value);
      }
   
      function getPassword(event) {
        setPassword(event.target.value);
      }
  return (
    <Flex
      minH={'100vh'}
      align={'center'}
      justify={'center'}
      bg={useColorModeValue('gray.50', 'gray.800')}>
      <Stack spacing={8} mx={'auto'} maxW={'lg'} py={12} px={6}>
        <Stack align={'center'}>
          <Heading fontSize={'4xl'}>Sign in to your account</Heading>
          <Heading fontSize={'1xl'} color="red">{message}</Heading>
          
        </Stack>

        
        <Box
          rounded={'lg'}
          bg={useColorModeValue('white', 'gray.700')}
          boxShadow={'lg'}
          p={8}>
          <Stack spacing={4}>
            <FormControl id="email">
              <FormLabel>Email address</FormLabel>
              <Input 
              onChange={getEmail}
              type="email"
              
              
              />
            </FormControl>
            <FormControl id="password">
              <FormLabel>Password</FormLabel>
              <Input 
              onChange={getPassword}
              type="password" />
            </FormControl>
            <Stack spacing={10}>
             
              <Button
                bg={'blue.400'}
                color={'white'}
                onClick={gotoEditor}
                _hover={{
                  bg: 'blue.500',
                }}>
                Sign in
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Stack>
    </Flex>
  )
}