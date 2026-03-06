export function Button({children}){
    return (
        <>
            <button className=" w-25 text-white mt-5 rounded-full hover:bg-[#f79aaf] transition-all  delay-75 bg-[#6a3f4a]">
                {children}
            </button>
        </>
    )
}