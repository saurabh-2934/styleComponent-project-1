// Style your components here
import styled from 'styled-components'

export const PageContainer = styled.div`
  padding: 100px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Heading = styled.h1`
  font-family: 'Roboto';
  color: #35469c;
  font-size: 30px;
`
export const FORM = styled.form`
  width: 40%;
`
export const LABEL = styled.label`
  color: #7e858e;
  font-family: 'Roboto';
  font-weight: 450;
  font-size: 15px;
`
export const INPUT = styled.input`
  outline: none;
  width: 100%;
  padding: 5px;
  margin-top: 5px;
  margin-bottom: 20px;
`
export const SELECT = styled.select`
  outline: none;
  width: 100%;
  padding: 5px;
  margin-top: 5px;
  margin-bottom: 20px;
`
export const BUTTON = styled.button`
  border-width: 0px;
  background-color: #0b69ff;
  color: #ffffff;
  padding: 10px 30px 10px 30px;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
`
export const ResultContainer = styled.div`
  width: 50%;
  height: 300px;
  background-image: url(${props => props.bgImage});
  background-size: cover;
  background-position: center;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`

export const Paragraph = styled.p`
  font-size: ${props => props.fSize}px;
  color: #fff;
  font-family: 'Roboto';
`
