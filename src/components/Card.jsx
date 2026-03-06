import { Button } from './Button';
export function Card({name , phone , email , children}){
    return (
        <>
            <div className="w-2xs h-120 bg-[#8e4256] overflow-hidden rounded-4xl  flex flex-col items-center justify-between">
                <div className="py-5 px-3 flex flex-col items-center justify-center gap-6">
                    <h6 className=" text-white font-serif">Company Name</h6>
                    {children}
                </div>
                <div className="w-full h-90 bg-gray-400 rounded-t-full text-[#6a3f4a] py-6 px-2 flex-col flex items-center justify-center ">
                    <p><span className='text-[#8e4256]'>Name : </span> {name}</p>
                    <p><span className='text-[#8e4256]'>Phone : </span> {phone}</p>
                    <p><span className='text-[#8e4256]'>Email : </span> {email}</p>
                    <Button>Read More</Button>
                </div>
            </div>
        </>
    )
}