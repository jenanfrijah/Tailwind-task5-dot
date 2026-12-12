const Card = () => {
  return (

    <>
    <nav className="flex justify-between items-center px-20 py-5 bg-gray-200">
        <p className="font-bold">Company Name</p>
        <p className="flex gap-10 underline text-gray-600 a:hover: cursor-pointer">
        <a>Features</a>
        <a>Enterprise</a>
        <a>Support</a>
        <a>Pricing</a>
        </p>
    </nav>
    <div className="mt-20">
    <p className="text-4xl font-bold text-center">Pricing</p>
    <p className=" text-xl  text-center mt-4">Quickly build an effective pricing table for your potential customers with this example. its built with Tailwind CSS components and utilities with little customization.</p>

    <div className="flex justify-center items-center gap-10 mt-10">
    <div className ="bg-gray w-96 h-76 flex flex-col justify-center items-center rounded-lg shadow-lg">
        <div className="text-2xl bg-gray-200 py-1.5 px-42.5 rounded">Free</div>
        <div className="bg-white h-56 flex flex-col ">
            <p className="text-4xl font-bold text-center mt-2">$0/mo</p>
            <p className="w-45 mt-5 mx-auto">10 users included 2GB of storage Email support Help center access</p>
            <input className="bg-white py-2 px-4 border border-blue-400 rounded text-blue-400 font-bold w-90 mt-auto hover:bg-blue-400 hover:text-white cursor-pointer "
            type="button" value="Sign up for free"/>
        </div>
         </div>
    
      <div className ="bg-gray w-96 h-76 flex flex-col justify-center items-center rounded-lg shadow-lg">
        <div className="text-2xl bg-gray-200 py-1.5 px-43.5 rounded">Pro</div>
        <div className="bg-white h-56 flex flex-col ">
            <p className="text-4xl font-bold text-center mt-2">$15/mo</p>
            <p className="w-45 mt-5 mx-auto">20 users included 10GB of storage Priority email support Help center access</p>
            <input className="bg-blue-400 py-2 px-4 text-white rounded text-blue-400 font-bold w-90 mt-auto hover:cursor-pointer "
            type="button" value="Get started"/>
        </div>
         </div>

           <div className ="bg-gray w-96 h-76 flex flex-col justify-center items-center rounded-lg shadow-lg">
        <div className="text-2xl bg-gray-200 py-1.5 px-35 rounded">Enterprise</div>
        <div className="bg-white h-56 flex flex-col ">
            <p className="text-4xl font-bold text-center mt-2">$29/mo</p>
            <p className="w-45 mt-5 mx-auto">30 users included 15GB of Phone and email support Help center access</p>
            <input className="bg-blue-400 py-2 px-4 text-white rounded text-blue-400 font-bold w-90 mt-auto hover:cursor-pointer "
            type="button" value="Get started"/>
        </div>
         </div>
         </div>
         </div>
  </>
      
 
  )
}

export default Card
