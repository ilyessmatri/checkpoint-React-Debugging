import AddMovie from "./AddMovie"
import CardMovie from "./cardmovie"
import FilterMovie from "./FilterMovie"
const ListMovies=({movies, titleInput, rate,setTitleInput, setMovies, setRate})=>{
    var x =  movies.filter((el,i,t)=> el.title.toLowerCase().includes(titleInput.toLowerCase()) && el.rating >= rate)
    return(
        <div>
              <FilterMovie setTitleInput={setTitleInput} setRate={setRate} titleInput={titleInput} rate={rate} />
              <AddMovie movies={movies} setMovies={setMovies}/>
               <div id="listMovie">
            {
               x.length === 0 ?
                
                <h1>Mafamech film</h1>
                :
                x.map((el,i,t)=> <CardMovie el={el}/> )
            }
        </div>
        </div>
    )
}
export default ListMovies