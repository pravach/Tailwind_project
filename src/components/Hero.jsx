import heroImage from "../assets/Antique_gramophone_with_floral_horn_202606151022.jpeg"

function Hero() {
  return (
    <>
    <div className="heroimg relative">
        <img src={heroImage} className="w-full h-screen object-cover">
</img>
  <h1 className="absolute top-20 bottom-0 left-1/2 translate-y-1/2 -translate-x-1/2 text-9xl font-bold">Gramophone</h1>
<h1 className="absolute top-1/3 left-1/2 -translate-x-1/2 text-amber-400 text-6xl font-bold  sm:text-4xl md:text-5xl lg:text-6xl">Feel the magic.... </h1>
<button className="button_animation absolute w-30 text-amber-50 bg-black animate-bounce border-2 rounded-4xl border-amber-950 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Know More</button>
    </div>



      
    </>
  )
}

export default Hero
