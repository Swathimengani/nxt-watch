import styled from 'styled-components'

export const SidebarContainer = styled.div`
  width: 240px;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100vh;
`

export const NavList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
`

export const NavItem = styled.li`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;

  background-color: ${props => {
    if (props.active && props.isDarkTheme) return '#383838'
    if (props.active && !props.isDarkTheme) return '#f1f5f9'
    return 'transparent'
  }};

  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const NavText = styled.p`
  margin-left: 15px;
  font-size: 14px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const Footer = styled.div`
  padding: 20px;
`

export const FooterText = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  font-size: 14px;
`

export const SocialIcons = styled.div`
  display: flex;
  margin: 15px 0;
`

export const SocialIcon = styled.img`
  width: 30px;
  margin-right: 10px;
`
