import {withRouter, Link} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {BiListPlus} from 'react-icons/bi'

import ThemeContext from '../../context/ThemeContext'

import {
  SidebarContainer,
  NavList,
  NavItem,
  NavText,
  Footer,
  FooterText,
  SocialIcons,
  SocialIcon,
} from './styledComponents'

const Sidebar = props => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const {location} = props
      const {pathname} = location

      const getActiveStyle = path => pathname === path

      return (
        <SidebarContainer isDarkTheme={isDarkTheme}>
          <NavList>
            <Link to="/" style={{textDecoration: 'none'}}>
              <NavItem isDarkTheme={isDarkTheme} active={getActiveStyle('/')}>
                <AiFillHome />
                <NavText isDarkTheme={isDarkTheme}>Home</NavText>
              </NavItem>
            </Link>

            <Link to="/trending" style={{textDecoration: 'none'}}>
              <NavItem
                isDarkTheme={isDarkTheme}
                active={getActiveStyle('/trending')}
              >
                <HiFire />
                <NavText isDarkTheme={isDarkTheme}>Trending</NavText>
              </NavItem>
            </Link>

            <Link to="/gaming" style={{textDecoration: 'none'}}>
              <NavItem
                isDarkTheme={isDarkTheme}
                active={getActiveStyle('/gaming')}
              >
                <SiYoutubegaming />
                <NavText isDarkTheme={isDarkTheme}>Gaming</NavText>
              </NavItem>
            </Link>

            <Link to="/saved-videos" style={{textDecoration: 'none'}}>
              <NavItem
                isDarkTheme={isDarkTheme}
                active={getActiveStyle('/saved-videos')}
              >
                <BiListPlus />
                <NavText isDarkTheme={isDarkTheme}>Saved Videos</NavText>
              </NavItem>
            </Link>
          </NavList>

          <Footer>
            <FooterText isDarkTheme={isDarkTheme}>CONTACT US</FooterText>
            <SocialIcons>
              <SocialIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <SocialIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <SocialIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linkedin logo"
              />
            </SocialIcons>
            <FooterText isDarkTheme={isDarkTheme}>
              Enjoy! Now to see your channels and recommendations!
            </FooterText>
          </Footer>
        </SidebarContainer>
      )
    }}
  </ThemeContext.Consumer>
)

export default withRouter(Sidebar)
