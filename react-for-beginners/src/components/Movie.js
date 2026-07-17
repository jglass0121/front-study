import PropTypes from "prop-types";
import { Link } from "react-router-dom";
// 새로고침 없이 이동 a -> Link로 바꾸기
// {} -> 값이나 표현식을 넣는 용도
// ${} 백틱 , 문자열 안에서 변수 넣기
function Movie({key,id,coverImg, title, summary, year}){
    return (<div>
                <h2><Link to={`/movie/${id}`}>{title}</Link></h2>
                <img src = {coverImg} alt={title}></img>

                <p>Summary: {summary.length > 100 ? `${summary.slice(0, 100)}...` : summary}</p>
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