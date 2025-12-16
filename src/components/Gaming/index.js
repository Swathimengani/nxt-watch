import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {SiYoutubegaming} from 'react-icons/si'

import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeContext from '../../context/ThemeContext'

import {
  GamingContainer,
  PageBody,
  ContentContainer,
  HeadingContainer,
  IconContainer,
  Heading,
  GamesList,
  GameItem,
  Thumbnail,
  GameTitle,
  ViewCount,
  FailureContainer,
  FailureImg,
  FailureHeading,
  FailureText,
  RetryButton,
} from './styledComponents'

const apiStatusConstants = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Gaming extends Component {
  state = {
    gamesList: [],
    apiStatus: apiStatusConstants.loading,
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    const jwtToken = Cookies.get('jwt_token')
    this.setState({apiStatus: apiStatusConstants.loading})

    const response = await fetch('https://apis.ccbp.in/videos/gaming', {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    const data = await response.json()

    if (response.ok) {
      const updatedData = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
      }))

      this.setState({
        gamesList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  render() {
    const {gamesList, apiStatus} = this.state

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <>
            <Header />
            <GamingContainer data-testid="gaming" isDarkTheme={isDarkTheme}>
              <PageBody>
                <Sidebar />
                <ContentContainer>
                  <HeadingContainer isDarkTheme={isDarkTheme}>
                    <IconContainer>
                      <SiYoutubegaming />
                    </IconContainer>
                    <Heading>Gaming</Heading>
                  </HeadingContainer>

                  {apiStatus === apiStatusConstants.loading && (
                    <div data-testid="loader" className="loader-container">
                      <Loader type="ThreeDots" color="#ffffff" />
                    </div>
                  )}

                  {apiStatus === apiStatusConstants.success && (
                    <GamesList>
                      {gamesList.map(game => (
                        <Link
                          key={game.id}
                          to={`/videos/${game.id}`}
                          style={{textDecoration: 'none'}}
                        >
                          <GameItem>
                            <Thumbnail
                              src={game.thumbnailUrl}
                              alt="video thumbnail"
                            />
                            <GameTitle>{game.title}</GameTitle>
                            <ViewCount>
                              {game.viewCount} Watching Worldwide
                            </ViewCount>
                          </GameItem>
                        </Link>
                      ))}
                    </GamesList>
                  )}

                  {apiStatus === apiStatusConstants.failure && (
                    <FailureContainer>
                      <FailureImg
                        src={
                          isDarkTheme
                            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
                        }
                        alt="failure view"
                      />
                      <FailureHeading>
                        Oops! Something Went Wrong
                      </FailureHeading>
                      <FailureText>
                        We are having trouble completing your request
                      </FailureText>
                      <RetryButton onClick={this.getGamingVideos}>
                        Retry
                      </RetryButton>
                    </FailureContainer>
                  )}
                </ContentContainer>
              </PageBody>
            </GamingContainer>
          </>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Gaming
