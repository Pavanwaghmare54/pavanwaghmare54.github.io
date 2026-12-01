export default function SectionHeading({ index, title, accent, description }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-index">{index}</p>
        <h2>{title} <span>{accent}</span></h2>
      </div>
      <p className="section-aside">{description}</p>
    </div>
  )
}
