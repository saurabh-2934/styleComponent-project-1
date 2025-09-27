import {Component} from 'react'
import {
  PageContainer,
  Heading,
  FORM,
  LABEL,
  INPUT,
  SELECT,
  BUTTON,
  ResultContainer,
  Paragraph,
} from './styledComponents'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]
// Write your code here

class MemeGenerator extends Component {
  state = {
    imageUrl: '',
    topText: '',
    bottomText: '',
    fontSize: 8,
    isFormSubmmited: false,
  }

  onChangeImage = event => {
    this.setState({imageUrl: event.target.value})
  }

  onChangeTop = event => {
    this.setState({topText: event.target.value})
  }

  onChangeBottom = event => {
    this.setState({bottomText: event.target.value})
  }

  onChangeFont = event => {
    this.setState({fontSize: event.target.value})
  }

  submitForm = event => {
    event.preventDefault()
    const {imageUrl, topText, bottomText, fontSize, isFormSubmmited} =
      this.state

    this.setState({isFormSubmmited: true})
  }

  render() {
    const {imageUrl, topText, bottomText, fontSize, isFormSubmmited} =
      this.state

    return (
      <PageContainer>
        <FORM onSubmit={this.submitForm}>
          <Heading>Meme Generator</Heading>
          <LABEL htmlFor="ImageUrl">Image URL</LABEL>
          <INPUT
            id="ImageUrl"
            type="text"
            placeholder="Enter the Image URL"
            onChange={this.onChangeImage}
            value={imageUrl}
          />

          <LABEL htmlFor="topText">Top Text</LABEL>
          <INPUT
            id="topText"
            type="text"
            placeholder="Enter the Top Text"
            onChange={this.onChangeTop}
            value={topText}
          />

          <LABEL htmlFor="bottomText">Bottom Text</LABEL>
          <INPUT
            id="bottomText"
            type="text"
            placeholder="Enter the Bottom Text"
            onChange={this.onChangeBottom}
            value={bottomText}
          />

          <LABEL htmlFor="font">Font Size</LABEL>
          <SELECT onChange={this.onChangeFont} id="font">
            {fontSizesOptionsList.map(eachData => (
              <option key={eachData.optionId} value={eachData.optionId}>
                {eachData.displayText}
              </option>
            ))}
          </SELECT>

          <BUTTON type="submit">Generate</BUTTON>
        </FORM>

        {isFormSubmmited && (
          <ResultContainer bgImage={imageUrl} data-testid="meme">
            <Paragraph fSize={fontSize}>{topText}</Paragraph>
            <Paragraph fSize={fontSize}>{bottomText}</Paragraph>
          </ResultContainer>
        )}
      </PageContainer>
    )
  }
}

export default MemeGenerator
