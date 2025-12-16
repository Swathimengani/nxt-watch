import {Link} from 'react-router-dom'
import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeContext from '../../context/ThemeContext'

import {
  SavedVideosContainer,
  PageBody,
  ContentContainer,
  HeadingContainer,
  Heading,
  VideosList,
  VideoItem,
  Thumbnail,
  VideoDetails,
  Title,
  ChannelName,
  MetaData,
  NoSavedContainer,
  NoSavedImg,
  NoSavedHeading,
  NoSavedText,
} from './styledComponents'

const SavedVideos = () => (
  <ThemeContext.Consumer>
    {({isDarkTheme, savedVideosList}) => (
      <>
        <Header />
        <SavedVideosContainer
          data-testid="savedVideos"
          isDarkTheme={isDarkTheme}
        >
          <PageBody>
            <Sidebar />
            <ContentContainer>
              {savedVideosList.length === 0 ? (
                <NoSavedContainer>
                  <NoSavedImg
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                  />
                  <NoSavedHeading>No saved videos found</NoSavedHeading>
                  <NoSavedText>
                    You can save your videos while watching them
                  </NoSavedText>
                </NoSavedContainer>
              ) : (
                <>
                  <HeadingContainer>
                    <Heading>Saved Videos</Heading>
                  </HeadingContainer>
                  <VideosList>
                    {savedVideosList.map(video => (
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
                              {video.viewCount} views · {video.publishedAt}
                            </MetaData>
                          </VideoDetails>
                        </VideoItem>
                      </Link>
                    ))}
                  </VideosList>
                </>
              )}
            </ContentContainer>
          </PageBody>
        </SavedVideosContainer>
      </>
    )}
  </ThemeContext.Consumer>
)

export default SavedVideos
