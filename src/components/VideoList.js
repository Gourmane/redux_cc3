import {useDispatch,useSelector} from 'react-redux'
import { delVideoAction } from '../config/actionCreatore'
import {Link} from 'react-router-dom'

export default function VideoList(){

  const videos = useSelector(data=>data.video)

  const dispatch = useDispatch()

  function handlDelete(id){
    dispatch(delVideoAction(id))
  }

    return(
        <>
          <table border='1'>
            <thead>
                <tr>
                    <th>ID</th><th>TITRE</th><th>URL</th><th>IMAGE</th><th>ACTION</th>
                </tr>
                </thead>
                <tbody>
                     {videos.map(v=>(
                        <tr key={v.id} >
                            <td>
                            <Link to={`/videoDetails/${v.id}`} >
                                 {v.id} 
                             </Link>
                          </td>
                           <td>{v.titre} </td>
                           <td>{v.url} </td>
                           <td>{v.image} </td>
                           <td><button onClick={()=>handlDelete(v.id)} >supprimer</button></td>
                        </tr>
                     ))}
                </tbody>
          </table>
        </>
    )
}