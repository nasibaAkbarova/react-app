
import { useNavigate } from 'react-router-dom'

function Card({item}) {
  const navigate=useNavigate()
  const gotoDetail=()=>{
    navigate(`/detail/${item.id}`)
  }
  return (
    <div onClick={gotoDetail} className='bg-blue-500 flex items-center  flex-col rounded border-2'>
      <h2>{item.id}</h2>
      <h2>{item.nom}</h2>
      <h2>{item.narx}</h2>
    </div>
  )
}

export default Card
