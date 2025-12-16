import styled from 'styled-components'

export const TrendingContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
`

export const ContentContainer = styled.div`
  flex-grow: 1;
  padding: 20px;
`

export const HeadingContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f1f5f9')};
  padding: 20px;
`

export const IconContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#000000' : '#e2e8f0')};
  padding: 10px;
  border-radius: 50%;
  margin-right: 15px;
  color: #ff0000;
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

export const VideoTitle = styled.p`
  font-weight: 600;
`

export const ChannelName = styled.p`
  color: #64748b;
`

export const MetaData = styled.p`
  color: #64748b;
`

export const FailureContainer = styled.div`
  text-align: center;
`

export const FailureImg = styled.img`
  width: 300px;
`

export const FailureHeading = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const FailureText = styled.p`
  color: #64748b;
`

export const RetryButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  cursor: pointer;
`
export const PageBody = styled.div`
  display: flex;
  width: 100%;
  min-height: 100vh;
`
export const Title = styled.p`
  font-size: 16px;
  font-weight: 500;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  margin: 0 0 8px 0;
`
