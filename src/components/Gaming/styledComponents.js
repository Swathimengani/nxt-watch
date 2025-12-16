import styled from 'styled-components'

export const GamingContainer = styled.div`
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
  background-color: #000000;
  padding: 10px;
  border-radius: 50%;
  margin-right: 15px;
  color: #ff0000;
`

export const Heading = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const GamesList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
`

export const GameItem = styled.li`
  width: 200px;
  margin: 15px;
`

export const Thumbnail = styled.img`
  width: 100%;
`

export const GameTitle = styled.p`
  font-weight: 600;
`

export const ViewCount = styled.p`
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
