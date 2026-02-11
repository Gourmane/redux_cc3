import {useParams , Link} from 'react-router-dom'
import { useSelector } from 'react-redux'



export default function VideoDetails(){

   const {id} = useParams()

   const videos = useSelector(data=>data.video)
    console.log(videos);

   const video = videos.find(v=>v.id===Number(id))
   console.log(video);
   

    return(
        <>
         <h1>details</h1>
         
            <h3>{video.id} </h3>
            <h3>{video.titre} </h3>
            <h3>{video.url} </h3>
            <h3>{video.image} </h3>
         
         <Link to='/' >
         <p>Retour</p>
         </Link>
        </>
    )
}