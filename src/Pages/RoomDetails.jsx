import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, facilityIcons, roomCommonData, roomsDummyData } from '../assets/assets'
import StarRating from '../components/StarRating'

const RoomDetails = () => {

    const {id} = useParams()
    const[room,setRooms] = useState(null)
    const[mainImage,setMainImage] = useState(null)
    
    useEffect(()=>{
     const room =  roomsDummyData.find(room => room._id === id)
     room && setRooms(room)
     room && setMainImage(room.images[0])
    },[])

  return room && (
    <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32' >
        <div className='flex flex-col md:flex-row items-start md:items-center gap-2'>
            <h1 className='text-3xl md:text-4xl font-playfair'>
                {room.hotel.name}<span className='font-inter text-sm'>({room.roomType})</span></h1>
            <p className='text-xs font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full'>20% OFF</p>
        </div>
        <div className='flex items-center gap-1 mt-2'>
            <StarRating/>
            <p className='ml-2'>200+ reviews </p>
        </div>
        <div className='flex items-center gap-1 text-gray-500 mt-2'>
            <img src={assets.locationIcon} alt="location-icon" />
            <span>{room.hotel.address}</span>
        </div>
        <div className='flex flex-col lg:flex-row mt-6 gap-6'>
            <div className='lg:w-1/2 w-full'>
                <img src={mainImage} alt="room inage"  
                className='w-full rouned-xl shadow-lg object-cover'/>
            </div>
            <div className='grid grid-cols-2 gap-4 lg:w-1/2 w-full'>
                {room?.images.length > 1 && room.images.map((image, index)=>(
                    <img  onClick={()=>setMainImage(image)}
                    key={index} src={image} alt='roomimage'
                     className={`w-full rounded-xl shadow-md object-cover cursor-pointer ${mainImage === image && 'outline-3 outline-orange-500'}`}
                    />
                ))}
            </div>
        </div>
        <div className='flex flex-col md:flex-row md:justify-between mt-10'>
          <div className='flex flex-col'>
            <h1 className='text-3xl md:text-4xl font-playfair'>Enjoy the best of our Hotel</h1>
            <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
                {room.amenities.map((item, index)=>(
                    <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100'>
                        <img src={facilityIcons[item]} alt={item}  className='w-5 h-5'/>
                        <p className='text-xs'>{item}</p>
                    </div>
                 ))}
            </div>
          </div>
          <p className='text-2xl font-medium'>${room.pricePerNight}/night</p>
        </div>
        <form className='flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-xl mx-auto mt-16 max-w-6xl'>
            <div className='flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>
               <div className='flex flex-col'>
                <label htmlFor="checkindate" className='font-medium'>Check-in</label>
                <input type="date" placeholder='check-in' id="checkindate" className='w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none' required/>
               </div>
                 <div className='w-px h-15 bg-gray-300/70 max-md:hidden'></div>
                <div className='flex flex-col'>
                <label htmlFor="checkoutdate" className='font-medium'>Check-out</label>
                <input type="date" placeholder='check-out' id="checkoutdate" className='w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none' required/>
               </div>
               <div className='w-px h-15 bg-gray-300/70 max-md:hidden'></div>
                <div className='flex flex-col'>
                <label htmlFor="guests" className='font-medium'>guests</label>
                <input type="number" placeholder='guests' id="0" className='max-w-20 rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none' required/>
               </div>
            </div>
            <button type='submit' className='bg-blue-800 hover:bg-primary-dull active:scale-95 transition-all text-white rounded-md max-md:w-full max-md:mt-6 md:px-25 md:py-4 text-base cursor-pointer'>check-Availabilty</button>
        </form>
        <div className='mt-25 space-y-4'>
            {roomCommonData.map((spec, index)=>(
                <div key={index} className='flex items-start gap-2'>
                     <img src={spec.icon} alt={`${spec.title}-icon`} className='w-6.5' />
                     <div>
                        <p className='text-base'>{spec.title}</p>
                        <p className='text-gray-500'>{spec.description}</p>
                     </div>
                </div>
            ))}
        </div>
        <div className='max-w-3xl border-y border-gray-300 my-15 py-10 text-gray-500'>
            <p>
                Welcome to your perfect getaway — a clean, safe, and well-maintained space designed with your comfort in mind. Our hotel strictly follows Staybnb’s enhanced cleaning protocols, ensuring every room is thoroughly sanitized before your arrival. Whether you're here for business or relaxation, rest easy knowing your health and hygiene are our top priorities.
                Located in an excellent location, our property is just minutes away from top attractions, restaurants, and transport hubs — no wonder 90% of our guests rate the location 5 stars. From your first step through the door, you’ll experience a smooth and hassle-free check-in, with 100% of past guests giving our check-in process a perfect score.
                Book your stay with confidence — where cleanliness, convenience, and guest satisfaction come together for a truly memorable experience.
            </p>

        </div>
        <div className='flex flex-col items-start gap-4'>
              <div className='flex gap-4'>
                <img src={room.hotel.owner.image} alt="host" className='h-14 w-14 md:h-18 md:w-18 rounded-full'/>
                <div>
                    <p className='text-lg md:text-xl'>Hosted by {room.hotel.name}</p>
                    <div className='flex items-center mt-1'>
                        <StarRating/>
                        <p className='ml-2'>200+ reviews</p>
                    </div>
                </div>
              </div>
            <button className='bg-blue-800 hover:bg-primary-dull  transition-all px-6 py-2.5 mt-4 cursor-pointer'>Contact Now</button>
        </div>
    </div>
  )
}

export default RoomDetails
