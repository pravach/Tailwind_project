
function NavBar(){
    return(
        <>
        <div className="fixed z-50 font-poppins top-2.5 text-brown-400 w-full h-10 mt-4 flex gap-6 justify-center md:text-2xl  lg:text-2xl ">
            <label className="text-black">Home</label>
            <label className="text-amber-400">About</label>
            <label className="text-black">Contact</label>
            <div className="relative">
            <button className="absolute w-25  left-5 md:left-30 lg:left-90 bg-black rounded-4xl text-white px-4 py-2 rounded-lg">login</button>

            </div>
            
            
        </div>
        </>
    )
}
export default NavBar;