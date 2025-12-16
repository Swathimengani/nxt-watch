import styled from 'styled-components'

export const SavedVideosContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
`

export const ContentContainer = styled.div`
  flex-grow: 1;
  padding: 20px;
`

export const HeadingContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f1f5f9')};
  padding: 20px;
`

export const Heading = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const VideosList = styled.ul`
  list-style-type: none;
  padding: 0;
`

export const VideoItem = styled.li`
  display: flex;
  margin-bottom: 20px;
`

export const Thumbnail = styled.img`
  width: 300px;
  margin-right: 20px;
`

export const VideoDetails = styled.div``

export const Title = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  font-weight: 600;
`

export const ChannelName = styled.p`
  color: #64748b;
`

export const MetaData = styled.p`
  color: #64748b;
`

export const NoSavedContainer = styled.div`
  text-align: center;
`

export const NoSavedImg = styled.img`
  width: 300px;
`

export const NoSavedHeading = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const NoSavedText = styled.p`
  color: #64748b;
`
export const PageBody = styled.div`
  display: flex;
  width: 100%;
  min-height: 100vh;
`
