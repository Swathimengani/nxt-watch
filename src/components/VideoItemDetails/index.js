import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import ReactPlayer from 'react-player'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {BiListPlus} from 'react-icons/bi'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeContext from '../../context/ThemeContext'

import {
  VideoItemDetailsContainer,
  PageBody,
  ContentContainer,
  VideoContainer,
  Title,
  MetaData,
  ButtonsContainer,
  ActionButton,
  ChannelContainer,
  ChannelLogo,
  ChannelDetails,
  Description,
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

class VideoItemDetails extends Component {
  state = {
    videoDetails: {},
    apiStatus: apiStatusConstants.loading,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(`https://apis.ccbp.in/videos/${id}`, {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    const data = await response.json()

    if (response.ok) {
      const video = data.video_details

      this.setState({
        videoDetails: {
          id: video.id,
          title: video.title,
          videoUrl: video.video_url,
          viewCount: video.view_count,
          publishedAt: video.published_at,
          description: video.description,
          channel: video.channel,
        },
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  render() {
    const {videoDetails, apiStatus, isLiked, isDisliked} = this.state

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme, savedVideosList, addVideo, removeVideo}) => {
          const isSaved = savedVideosList.some(
            each => each.id === videoDetails.id,
          )

          const onClickSave = () => {
            if (isSaved) {
              removeVideo(videoDetails.id)
            } else {
              addVideo({
                ...videoDetails,
                channelName: videoDetails.channel.name,
              })
            }
          }

          return (
            <>
              <Header />
              <VideoItemDetailsContainer
                data-testid="videoItemDetails"
                isDarkTheme={isDarkTheme}
              >
                <PageBody>
                  <Sidebar />
                  <ContentContainer>
                    {apiStatus === apiStatusConstants.loading && (
                      <div data-testid="loader">
                        <Loader type="ThreeDots" color="#ffffff" />
                      </div>
                    )}

                    {apiStatus === apiStatusConstants.success && (
                      <VideoContainer>
                        <ReactPlayer
                          url={videoDetails.videoUrl}
                          width="100%"
                          height="360px"
                          controls
                        />
                        <Title>{videoDetails.title}</Title>
                        <MetaData>
                          {videoDetails.viewCount} views ·{' '}
                          {formatDistanceToNow(
                            new Date(videoDetails.publishedAt),
                          )}{' '}
                          ago
                        </MetaData>

                        <ButtonsContainer>
                          <ActionButton
                            active={isLiked}
                            onClick={() =>
                              this.setState({
                                isLiked: !isLiked,
                                isDisliked: false,
                              })
                            }
                          >
                            <AiOutlineLike /> Like
                          </ActionButton>
                          <ActionButton
                            active={isDisliked}
                            onClick={() =>
                              this.setState({
                                isDisliked: !isDisliked,
                                isLiked: false,
                              })
                            }
                          >
                            <AiOutlineDislike /> Dislike
                          </ActionButton>
                          <ActionButton active={isSaved} onClick={onClickSave}>
                            <BiListPlus /> {isSaved ? 'Saved' : 'Save'}
                          </ActionButton>
                        </ButtonsContainer>

                        <ChannelContainer>
                          <ChannelLogo
                            src={videoDetails.channel.profileImageUrl}
                            alt="channel logo"
                          />
                          <ChannelDetails>
                            <p>{videoDetails.channel.name}</p>
                            <p>
                              {videoDetails.channel.subscriberCount} subscribers
                            </p>
                          </ChannelDetails>
                        </ChannelContainer>

                        <Description>{videoDetails.description}</Description>
                      </VideoContainer>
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
                        <RetryButton onClick={this.getVideoDetails}>
                          Retry
                        </RetryButton>
                      </FailureContainer>
                    )}
                  </ContentContainer>
                </PageBody>
              </VideoItemDetailsContainer>
            </>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default VideoItemDetails
