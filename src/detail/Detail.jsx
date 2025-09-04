
import { ichimliklar } from '../dats/ichmliklar'
import { useParams } from 'react-router-dom'

function Detail() {
    const{id}=useParams()
    const currenProduct=ichimliklar.find(element => element.id===+id)
    console.log(currenProduct);
    
  return (
    <div>
      <h2 className='py-5 px-10'>salllom id :{id}</h2>
      
  
    </div>
  )
}

export default Detail
