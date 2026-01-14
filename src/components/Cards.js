

export default function Card(props) {


  return (
      <div className="card">
          <div className="card--name">{props.companyName}</div>
          <img src={`./img/${props.img}`} className="card--image" />
          <div className="card--stats">
            <span className="bold">{props.companyName}</span>
          </div>
          <p>{props.body}</p>
      </div>
  )
}
