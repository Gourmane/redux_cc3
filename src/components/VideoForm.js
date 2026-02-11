import {useState} from 'react'
import {useSelector , useDispatch} from 'react-redux'
import { addVideoAction } from '../config/actionCreatore'
import {useNavigate} from 'react-router-dom'


export default function VideoForm(){

   const [video , setVideo] = useState({
    id:'' , titre:'' , url :'', image :''
   })

   const count = useSelector(data=>data.video)

   const dispatch = useDispatch()

   const navigete = useNavigate()

   function handlAdd(){
    dispatch(addVideoAction({
        id:count.length + 1 ,
        titre:video.titre,
        url:video.url,
        image:video.image
    }))

    navigete('/')
   }

   function handlChange(e){
      setVideo({...video , [e.target.name ] : e.target.value})
   }

    return(
        <>
         <h1>form</h1>
         <form onSubmit={(e)=> e.preventDefault()} >
    titre : <input type='text' name='titre' onChange={handlChange} value={video.titre} />
    url : <input type='text' name='url' onChange={handlChange} value={video.url} />
            image : <input type='text' name='image' onChange={handlChange} value={video.image} />
            <button onClick={()=>handlAdd()} >Ajouter</button>
         </form>
        </>
    )
}