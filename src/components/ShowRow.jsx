import { Link } from "react-router-dom";
import ShowCard from "./ShowCard";
import "./showRow.css";
function ShowRow({ title, shows, seeAllTo }) {
  return (
    <>
      <section className="show-row">
        <div className="show-row_header">
          <h2>{title}</h2>
          {seeAllTo && <Link to={seeAllTo}>See All →</Link>}
        </div>
        <div className="show-row_list">
          {shows.map((show) => {
            return <ShowCard key={show.id} show={show} compact />;
          })}
        </div>
      </section>
    </>
  );
}
export default ShowRow;
