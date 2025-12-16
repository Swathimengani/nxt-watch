import styled from 'styled-components'

export const HomeContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  min-height: 100vh;
`
export const PageBody = styled.div`
  display: flex;
  width: 100%;
  min-height: 100vh;
`
export const ContentContainer = styled.div`
  flex-grow: 1;
  padding: 20px;
`

export const Banner = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  padding: 20px;
  position: relative;
`

export const BannerLogo = styled.img`
  width: 150px;
`

export const BannerText = styled.p`
  font-size: 16px;
  margin: 10px 0;
`

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
`

export const SearchContainer = styled.div`
  display: flex;
  margin: 20px 0;
`

export const SearchInput = styled.input`
  flex-grow: 1;
  padding: 8px;
`

export const SearchButton = styled.button`
  padding: 8px;
`

export const VideosList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
`

export const VideoItem = styled.li`
  width: 250px;
  margin: 10px;
`

export const Thumbnail = styled.img`
  width: 100%;
`

export const VideoDetails = styled.div`
  display: flex;
`

export const ChannelLogo = styled.img`
  width: 40px;
  margin-right: 10px;
`

export const VideoText = styled.div`
  font-size: 14px;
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

export const NoVideosContainer = styled.div`
  text-align: center;
`

export const NoVideosImg = styled.img`
  width: 300px;
`

export const NoVideosHeading = styled.h1``

export const NoVideosText = styled.p`
  color: #64748b;
`
