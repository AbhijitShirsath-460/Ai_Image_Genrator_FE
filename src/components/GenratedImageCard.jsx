// import React from 'react'
import { CircularProgress } from '@mui/material';
import styled from 'styled-components'


const Container = styled.div`
display : flex;
min-height : 300px;
gap : 16px;
justify-content : center;
align-items : center;
flex :1;
padding : 16px;
border : 2px dashed ${(theme) => theme.yellow};
color : ${(theme) => theme.arrow + 80};
border-radius : 20px;
`;

const Image = styled.img`
 width : 100%;
 height : 100%;
 object-fit : cover;
 border-radius : 24px;
 background : ${(theme) => theme.black + 50}

`;


const GenratedImageCard = ({ src, loading }) => {
  return (
    <Container>
      {
        loading ? (

          <>
          <CircularProgress  style={{color : "inherit", width : "24px" , height : "24px"}}/>
            Genrating your Image...
          </>

        ) : (

          <> {
            src ? <Image /> : <>Write a prompt to genrate Image</>
          }

          </>
        )
      }


    </Container>)
}

export default GenratedImageCard