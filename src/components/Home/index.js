import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiOutlineSearch} from 'react-icons/ai'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeContext from '../../context/ThemeContext'

import {
  HomeContainer,
  PageBody,
  ContentContainer,
  Banner,
  BannerLogo,
  BannerText,
  CloseButton,
  SearchContainer,
  SearchInput,
  SearchButton,
  VideosList,
  VideoItem,
  Thumbnail,
  VideoDetails,
  ChannelLogo,
  VideoText,
  FailureContainer,
  FailureImg,
  FailureHeading,
  FailureText,
  RetryButton,
  NoVideosContainer,
  NoVideosImg,
  NoVideosHeading,
  NoVideosText,
} from './styledComponents'

const apiStatusConstants = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.loading,
    searchInput: '',
    showBanner: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})
    const jwtToken = Cookies.get('jwt_token')
    const {searchInput} = this.state

    const response = await fetch(
      `https://apis.ccbp.in/videos/all?search=${searchInput}`,
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )

    const data = await response.json()

    if (response.ok) {
      const updatedVideos = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        channelName: each.channel.name,
        channelLogo: each.channel.profile_image_url,
        viewCount: each.view_count,
        publishedAt: each.published_at,
      }))

      this.setState({
        videosList: updatedVideos,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderVideos = () => {
    const {videosList} = this.state

    if (videosList.length === 0) {
      return (
        <NoVideosContainer>
          <NoVideosImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
          />
          <NoVideosHeading>No Search results found</NoVideosHeading>
          <NoVideosText>
            Try different key words or remove search filter
          </NoVideosText>
          <RetryButton onClick={this.getVideos}>Retry</RetryButton>
        </NoVideosContainer>
      )
    }

    return (
      <VideosList>
        {videosList.map(video => (
          <Link
            key={video.id}
            to={`/videos/${video.id}`}
            style={{textDecoration: 'none'}}
          >
            <VideoItem>
              <Thumbnail src={video.thumbnailUrl} alt="video thumbnail" />
              <VideoDetails>
                <ChannelLogo src={video.channelLogo} alt="channel logo" />
                <VideoText>
                  <p>{video.title}</p>
                  <p>{video.channelName}</p>
                  <p>
                    {video.viewCount} views ·{' '}
                    {formatDistanceToNow(new Date(video.publishedAt))} ago
                  </p>
                </VideoText>
              </VideoDetails>
            </VideoItem>
          </Link>
        ))}
      </VideosList>
    )
  }

  render() {
    const {searchInput, showBanner, apiStatus} = this.state

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <>
            <Header />
            <HomeContainer data-testid="home" isDarkTheme={isDarkTheme}>
              <PageBody>
                <Sidebar />
                <ContentContainer>
                  {showBanner && (
                    <Banner data-testid="banner">
                      <BannerLogo
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="nxt watch logo"
                      />
                      <BannerText>
                        Buy Nxt Watch Premium prepaid plans with UPI
                      </BannerText>
                      <RetryButton>GET IT NOW</RetryButton>
                      <CloseButton
                        data-testid="close"
                        onClick={() => this.setState({showBanner: false})}
                      >
                        ✕
                      </CloseButton>
                    </Banner>
                  )}

                  <SearchContainer>
                    <SearchInput
                      value={searchInput}
                      onChange={e =>
                        this.setState({
                          searchInput: e.target.value,
                        })
                      }
                    />
                    <SearchButton
                      data-testid="searchButton"
                      onClick={this.getVideos}
                    >
                      <AiOutlineSearch />
                    </SearchButton>
                  </SearchContainer>

                  {apiStatus === apiStatusConstants.loading && (
                    <div data-testid="loader" className="loader-container">
                      <Loader type="ThreeDots" color="#ffffff" />
                    </div>
                  )}

                  {apiStatus === apiStatusConstants.success &&
                    this.renderVideos()}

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
                      <RetryButton onClick={this.getVideos}>Retry</RetryButton>
                    </FailureContainer>
                  )}
                </ContentContainer>
              </PageBody>
            </HomeContainer>
          </>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
