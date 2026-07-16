import PropTypes from "prop-types";
import { Link } from "react-router-dom";
// 새로고침 없이 이동 a -> Link로 바꾸기
function Movie({key,id,coverImg, title, summary, year}){
    return (<div>
                <img src = {coverImg} alt={title}></img>
                <h2><Link to={`/movie/${id}`}>{title}</Link></h2>
                <p>Summary: {summary}</p>
                {/* <ul>
                    {people.map((person) => (
                        <li key={person}>{person}</li>
                    ))}
                </ul> */}
            </div>
    );
}

Movie.propTypes = {
    id: PropTypes.number.isRequired,
    coverImg: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    // genres: PropTypes.arrayOf(PropTypes.string).isRequired,
    year: PropTypes.number.isRequired
}   
export default Movie;