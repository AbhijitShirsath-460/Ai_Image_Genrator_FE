import Button from './CreateButton';
// import React from 'react'
import styled from 'styled-components'
import TextInput from './TextInput';
import { AutoAwesome, CreateRounded } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { CreatePost, GenerateAIImage } from '../api/api';
import { useState } from 'react';

const Form = styled.div`
  flex: 1;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 9%;
  justify-content: center;
`;
const Top = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;
const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;
const Desc = styled.div`
  font-size: 17px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary};
`;
const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary};
`;
const Actions = styled.div`
  flex: 1;
  display: flex;
  gap: 8px;
`;



//all props comes from createPost.jsx file pages directory
const GenrateImageForm = ({post ,setPost ,createPostLoading ,genrateImageLoading ,setGenrateImageLoading ,setCreatePostLoading }) => {

  const navigate =  useNavigate()
  const [error, setError] = useState("");


   const genrateImageFun = async()=>{
    setGenrateImageLoading(true);

    await GenerateAIImage({ prompt: post.prompt })
      .then((res) => {
        console.log("image genrate responce successfully" , res);
        
        setPost({
          ...post,
          photo: `data:image/jpge;base64,${res?.data?.photo}`,
        });

        setGenrateImageLoading(false);
      })
      .catch((error) => {
        setError(error?.response?.data?.message);
        setGenrateImageLoading(false);
      });
   };

   const createPostFun = async()=>{
    setCreatePostLoading(true);

    await CreatePost(post)
      .then((res) => {
        console.log("create post responce sucessfully" , res);
        setCreatePostLoading(false);
        navigate("/");
      })
      .catch((error) => {
        setError(error?.response?.data?.message);
        setCreatePostLoading(false);
      });
   }

  return (
    <Form>

      <Top>
        <Title>Genrate Image with the prompt</Title>
        <Desc>Write your prompt accrording to the image you want to the genrate</Desc>
      </Top>

      {/* you can post genrated AI Image to the community  */}

      <Body>
        <TextInput label="Author" value={post.name} handelChange={(e)=>setPost({...post , name : e.target.value})} placeholder="Enter your name..." name="name" />
        <TextInput label="Image Prompt" value={post.prompt} handelChange={(e)=>setPost({...post , prompt : e.target.value})} placeholder="Write a detailed prompt about the image..." name="name" rows="8" textArea />
      </Body>

      {/* you can post a AI Image to the community  */}
      
      <Actions>
        <Button text="Genrate Image" flex leftIcon={<AutoAwesome />} isLoading={genrateImageLoading} isDisabled={post?.prompt===""} onClick={()=>genrateImageFun()} />
        <Button text="Post Image" type="secondary" flex leftIcon={<CreateRounded />} isLoading={createPostLoading} isDisabled={post?.name ===""|| post?.prompt==="" || post?.photo ==="" } onClick={()=>createPostFun()} />
      </Actions>

    </Form>
  )
}

export default GenrateImageForm