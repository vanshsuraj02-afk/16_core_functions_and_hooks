import {notFound} from "next/navigation";


const Review =async ({params})=>{
    const {id} =  params;
    if(parseInt(id)>10){
        return notFound(); // one way in built , if not present in my file it will show default . if present custom then it will show that
    }
    return <div>Review for item {id}</div>
}

export default Review;
