import {withRouter, Link} from 'react-router-dom'
import Popup from 'reactjs-popup'
import Cookies from 'js-cookie'
import {FiLogOut} from 'react-icons/fi'
import {FaMoon} from 'react-icons/fa'
import {BsBrightnessHigh} from 'react-icons/bs'

import ThemeContext from '../../context/ThemeContext'

import {
  HeaderContainer,
  Logo,
  RightSection,
  ThemeButton,
  ProfileImg,
  LogoutButton,
  PopupContainer,
  PopupText,
  PopupButtons,
  CancelButton,
  ConfirmButton,
} from './styledComponents'

const Header = props => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value
      const {history} = props

      const onClickLogout = () => {
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      const logoUrl = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      return (
        <HeaderContainer isDarkTheme={isDarkTheme}>
          <Link to="/">
            <Logo src={logoUrl} alt="website logo" />
          </Link>

          <RightSection>
            <ThemeButton
              type="button"
              onClick={toggleTheme}
              data-testid="theme"
            >
              {isDarkTheme ? <BsBrightnessHigh /> : <FaMoon />}
            </ThemeButton>

            <ProfileImg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />

            <Popup
              modal
              trigger={
                <LogoutButton type="button">
                  <FiLogOut />
                </LogoutButton>
              }
              className="popup-content"
            >
              {close => (
                <PopupContainer isDarkTheme={isDarkTheme}>
                  <PopupText isDarkTheme={isDarkTheme}>
                    Are you sure, you want to logout?
                  </PopupText>
                  <PopupButtons>
                    <CancelButton type="button" onClick={() => close()}>
                      Cancel
                    </CancelButton>
                    <ConfirmButton type="button" onClick={onClickLogout}>
                      Confirm
                    </ConfirmButton>
                  </PopupButtons>
                </PopupContainer>
              )}
            </Popup>
          </RightSection>
        </HeaderContainer>
      )
    }}
  </ThemeContext.Consumer>
)

export default withRouter(Header)
