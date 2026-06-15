function NavBar(){
    return(
        <>
        <div className= "text-black-50 mt-4 flex gap-6 justify-center md:text-2xl  lg:text-2xl">
            <label>Home</label>
            <label>About</label>
            <label>Contact</label>
            <div className="animate-spin">
  ⚙️
</div>
        </div>
        </>
    )
}
export default NavBar;