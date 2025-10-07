import './index.css';

const Box = props => {
  const {text, className} = props

  return (
    <div className={`box ${className}`}>
      <p className='box-title'>{text}</p>
    </div>
  )
}

export default Box