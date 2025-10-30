// eslint-disable-next-line no-unused-vars
import React, { useState } from 'react'
import styled from 'styled-components'
import GenrateImageForm from '../components/GenrateImageForm';
import GenratedImageCard from '../components/GenratedImageCard';

const Container = styled.div`
  height: 100%;
  overflow-y: scroll;
  background: ${({ theme }) => theme.bg};
  padding: 30px 30px;
  padding-bottom: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  @media (max-width: 768px) {
    padding: 6px 10px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  height: fit-content;
  max-width: 1200px;
  gap: 8%;
  display: flex;
  justify-content: center;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const CreatePost = () => {

  const [genrateImageLoading, setGenrateImageLoading] = useState(false);
  const [createPostLoading, setCreatePostLoading] = useState(false);

  const [post, setPost] = useState({
    name: "",
    prompt: "",
    photo: ""
  });
  
  return (
    <Container>

      <Wrapper>
        <GenrateImageForm
          post={post}
          setPost={setPost}
          createPostLoading={createPostLoading}
          genrateImageLoading={genrateImageLoading}
          setGenrateImageLoading={setGenrateImageLoading}
          setCreatePostLoading={setCreatePostLoading}

        />

        <GenratedImageCard src={post?.photo} loading={genrateImageLoading} />
      </Wrapper>

    </Container>
  )
}

export default CreatePost