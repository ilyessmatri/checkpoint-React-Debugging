import { Rating } from "@mui/material"
import { Button } from "react-bootstrap"

const FilterMovie=({setTitleInput, setRate,titleInput ,rate})=>{
    const handleReste=()=>{
        setTitleInput('')
        setRate(0)
    }
    return(
        <div>
            <input value={titleInput} type="text" onChange={(e)=> setTitleInput(e.target.value)}/>
            <Rating value={rate} onChange={(e)=> setRate(e.target.value)}/>
            <Button onClick={handleReste}>Reset</Button>
        </div>
    )
}

export default FilterMovie