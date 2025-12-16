import styled from 'styled-components'

export const LoginContainer = styled.div`
  min-height: 100vh;
  background-color: #f9f9f9;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const LoginCard = styled.div`
  background-color: #ffffff;
  width: 350px;
  padding: 30px;
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.2);
`

export const Logo = styled.img`
  width: 150px;
  display: block;
  margin: 0 auto 30px;
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
`

export const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 5px;
`

export const Input = styled.input`
  padding: 8px;
  font-size: 14px;
`

export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
`

export const Checkbox = styled.input`
  margin-right: 8px;
`

export const Button = styled.button`
  width: 100%;
  background-color: #3b82f6;
  color: #ffffff;
  padding: 10px;
  border: none;
  cursor: pointer;
`

export const ErrorMsg = styled.p`
  color: #ff0b37;
  font-size: 14px;
  margin-top: 8px;
`
