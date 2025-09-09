import {Component} from 'react'
import {VscBold} from 'react-icons/vsc'
import {GoItalic} from 'react-icons/go'
import {AiOutlineUnderline} from 'react-icons/ai'
import {
  Outercont,
  Maincont,
  Firstcont,
  Secondcont,
  Heading,
  Theimg,
  Buttoncont,
  Button,
  Textarea,
} from './styledComponents'

class Answer extends Component {
  state = {activebtn: []}

  forbolder = () => {
    const {activebtn} = this.state

    if (activebtn.includes('bold')) {
      const newactivebtnnow = activebtn.filter(each => each !== 'bold')
      this.setState({activebtn: newactivebtnnow})
    } else {
      this.setState(prev => ({activebtn: [...prev.activebtn, 'bold']}))
    }
  }

  foritalic = () => {
    const {activebtn} = this.state

    if (activebtn.includes('italic')) {
      const newactivebtnnow = activebtn.filter(each => each !== 'italic')
      this.setState({activebtn: newactivebtnnow})
    } else {
      this.setState(prev => ({activebtn: [...prev.activebtn, 'italic']}))
    }
  }

  forunderline = () => {
    const {activebtn} = this.state

    if (activebtn.includes('underline')) {
      const newactivebtnnow = activebtn.filter(each => each !== 'underline')
      this.setState({activebtn: newactivebtnnow})
    } else {
      this.setState(prev => ({activebtn: [...prev.activebtn, 'underline']}))
    }
  }

  render() {
    const {activebtn} = this.state

    return (
      <Outercont>
        {console.log(activebtn)}
        <Maincont>
          <Firstcont>
            <Heading>Text Editor</Heading>
            <Theimg
              src="https://assets.ccbp.in/frontend/react-js/text-editor-img.png"
              alt="text editor"
            />
          </Firstcont>
          <Secondcont>
            <Buttoncont>
              <li>
                <Button
                  bool={activebtn.includes('bold')}
                  data-testid="bold"
                  onClick={this.forbolder}
                >
                  <VscBold size={25} />
                </Button>
              </li>
              <li>
                <Button
                  bool={activebtn.includes('italic')}
                  data-testid="italic"
                  onClick={this.foritalic}
                >
                  <GoItalic size={25} />
                </Button>
              </li>
              <li>
                <Button
                  bool={activebtn.includes('underline')}
                  data-testid="underline"
                  onClick={this.forunderline}
                >
                  <AiOutlineUnderline size={25} />
                </Button>
              </li>
            </Buttoncont>
            <Textarea props={activebtn} rows="25" cols="50" />
          </Secondcont>
        </Maincont>
      </Outercont>
    )
  }
}

export default Answer
