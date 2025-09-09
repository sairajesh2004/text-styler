import styled from 'styled-components'

export const Outercont = styled.div`
  background-color: #25262c;
  background-size: cover;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 50px;
`
export const Maincont = styled.div`
  background-color: #1b1c22;
  height: 500px;
  width: 850px;
  padding: 20px;
  display: flex;
  border-radius: 15px;
`
export const Firstcont = styled.div`
  background-color: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px;
  width: 420px;
`
export const Heading = styled.h1`
  color: white;
  margin: 10px;
  align-self: center;
  justify-content: flex-start;
`
export const Theimg = styled.img`
  width: 250px;
  height: 250px;
  margin: 10px;
  margin-top: 40px;
`
export const Secondcont = styled.div`
  background-color: #25262c;
  color: white;
  display: flex;
  flex-direction: column;
  width: 430px;
  margin: 13px;
  border-radius: 10px;
`
export const Buttoncont = styled.ul`
  background-color: transparent;
  display: flex;
  align-self: center;
  padding: 15px;
  list-style-type: none;
`
export const Button = styled.button`
  border: 0px;
  margin-right: 13px;
  background-color: transparent;
  color: white;
  color: ${props => (props.bool ? '#faff00' : '#f1f5f9')};
  font-size: 20px;
`
export const Textarea = styled.textarea`
  background-color: transparent;
  font-weight: ${props => (props.props.includes('bold') ? 'bold' : 'normal')};
  text-decoration: ${props =>
    props.props.includes('underline') ? 'underline' : 'normal'};
  font-style: ${props =>
    props.props.includes('italic') ? 'italic' : 'normal'};
  color: white;
  padding: 13px;
  font-size: 18px;
  border: 0px;
`
