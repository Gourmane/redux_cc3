const initiale = {
    video : [
        {id:1 , titre:'lolo' , url : 'kkkk' , image : 'mfllfoppf'},
         {id:2, titre:'lolo' , url : 'kkkk' , image : 'mfllfoppf'}
    ]
}

export default function reducer(state=initiale , action){
    switch(action.type){
        case 'ADD_VIDEO':
            return {...state, video : [...state.video , action.payload]}

        case 'DEL_VIDEO' : 
        return {...state, video : [...state.video.filter(v=>v.id!=action.payload)]}    

        default:
            return state    
    }
}