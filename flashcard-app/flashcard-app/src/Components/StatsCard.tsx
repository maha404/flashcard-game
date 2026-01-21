
interface props {
    title?: string;
    number?: string;
    icon?: string;
    styling?: string;
}

export default function StatsCard(props: props) {
  return (
    <div className="stats-card">
        <div className="stats-card-text">
            <p>{props.title}</p>
            <h2>{props.number}</h2>
        </div>
        <div className={props.styling}>
             <img src={props.icon} alt="" />
        </div>
    </div>
  )
}