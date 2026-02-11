export function addVideoAction(video){
    return {type : 'ADD_VIDEO' , payload : video}
}

export function delVideoAction(id){
    return {type : 'DEL_VIDEO' , payload : id}
}