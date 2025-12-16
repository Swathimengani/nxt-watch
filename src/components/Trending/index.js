import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {HiFire} from 'react-icons/hi'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeContext from '../../context/ThemeContext'

import {
  TrendingContainer,
  PageBody,
  ContentContainer,
  HeadingContainer,
  IconContainer,
  Heading,
  VideosList,
  VideoItem,
  Thumbnail,
  VideoDetails,
  Title,
  ChannelName,
  MetaData,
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

class Trending extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.loading,
  }

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    const jwtToken = Cookies.get('jwt_token')
    this.setState({apiStatus: apiStatusConstants.loading})

    const response = await fetch('https://apis.ccbp.in/videos/trending', {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    const data = await response.json()

    if (response.ok) {
      const updatedData = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        channelName: each.channel.name,
        viewCount: each.view_count,
        publishedAt: each.published_at,
      }))

      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  render() {
    const {videosList, apiStatus} = this.state

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <>
            <Header />
            <TrendingContainer data-testid="trending" isDarkTheme={isDarkTheme}>
              <PageBody>
                <Sidebar />
                <ContentContainer>
                  <HeadingContainer isDarkTheme={isDarkTheme}>
                    <IconContainer>
                      <HiFire />
                    </IconContainer>
                    <Heading>Trending</Heading>
                  </HeadingContainer>

                  {apiStatus === apiStatusConstants.loading && (
                    <div data-testid="loader" className="loader-container">
                      <Loader type="ThreeDots" color="#ffffff" />
                    </div>
                  )}

                  {apiStatus === apiStatusConstants.success && (
                    <VideosList>
                      {videosList.map(video => (
                        <Link
                          key={video.id}
                          to={`/videos/${video.id}`}
                          style={{textDecoration: 'none'}}
                        >
                          <VideoItem>
                            <Thumbnail
                              src={video.thumbnailUrl}
                              alt="video thumbnail"
                            />
                            <VideoDetails>
                              <Title>{video.title}</Title>
                              <ChannelName>{video.channelName}</ChannelName>
                              <MetaData>
                                {video.viewCount} views ·{' '}
                                {formatDistanceToNow(
                                  new Date(video.publishedAt),
                                )}{' '}
                                ago
                              </MetaData>
                            </VideoDetails>
                          </VideoItem>
                        </Link>
                      ))}
                    </VideosList>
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
                      <RetryButton onClick={this.getTrendingVideos}>
                        Retry
                      </RetryButton>
                    </FailureContainer>
                  )}
                </ContentContainer>
              </PageBody>
            </TrendingContainer>
          </>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Trending
