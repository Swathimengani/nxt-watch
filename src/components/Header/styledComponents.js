import styled from 'styled-components'

export const HeaderContainer = styled.div`
  height: 60px;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
`

export const Logo = styled.img`
  width: 120px;
`

export const RightSection = styled.div`
  display: flex;
  align-items: center;
`

export const ThemeButton = styled.button`
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  margin-right: 15px;
`

export const ProfileImg = styled.img`
  width: 30px;
  margin-right: 15px;
`

export const LogoutButton = styled.button`
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #ff0000;
`

export const PopupContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  padding: 20px;
  border-radius: 8px;
`

export const PopupText = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  font-size: 16px;
`

export const PopupButtons = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
`

export const CancelButton = styled.button`
  background-color: transparent;
  border: 1px solid #7e858e;
  color: #7e858e;
  padding: 6px 12px;
  cursor: pointer;
`

export const ConfirmButton = styled.button`
  background-color: #3b82f6;
  border: none;
  color: #ffffff;
  padding: 6px 12px;
  cursor: pointer;
`
