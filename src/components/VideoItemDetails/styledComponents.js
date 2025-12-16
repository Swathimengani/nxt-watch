import styled from 'styled-components'

export const VideoItemDetailsContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
`

export const ContentContainer = styled.div`
  flex-grow: 1;
  padding: 20px;
`

export const VideoContainer = styled.div``

export const Title = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  font-size: 18px;
  font-weight: 600;
`

export const MetaData = styled.p`
  color: #64748b;
`

export const ButtonsContainer = styled.div`
  display: flex;
  gap: 15px;
`

export const ActionButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  color: ${props => (props.active ? '#2563eb' : '#64748b')};
  font-size: 14px;
`

export const ChannelContainer = styled.div`
  display: flex;
  margin-top: 20px;
`

export const ChannelLogo = styled.img`
  width: 50px;
  margin-right: 15px;
`

export const ChannelDetails = styled.div`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const Description = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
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
