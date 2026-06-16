import img1 from"../assets/img1.jpg";
import img2 from"../assets/img2.jpg";
import img3 from"../assets/img3.jpeg";
import { motion } from "framer-motion";

function About() {
  const images = [img1, img2, img3];

  return (
    <section className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-200 py-20 px-6">
      
    

      <div className="flex flex-col md:flex-row justify-center items-center gap-10">

        {images.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
            }}
            whileHover={{
              y: -20,
              scale: 1.05,
            }}
            className="
              relative
              overflow-hidden
              rounded-[40px]
              bg-white/20
              backdrop-blur-lg
              border border-white/30
              shadow-[0_20px_50px_rgba(0,0,0,0.25)]
              group
            "
          >
        
            <div
              className="
                absolute inset-0
                bg-gradient-to-r
                from-amber-400/0
                via-amber-300/20
                to-amber-500/0
                opacity-0
                group-hover:opacity-100
                transition-all
                duration-700
              "
            />

            <motion.img
              src={img}
              alt={`Gramophone ${index + 1}`}
              className="
                w-[350px]
                h-[450px]
                object-cover
                rounded-[40px]
                border-[3px]
                border-amber-800
                transition-all
                duration-700
                group-hover:scale-110
              "
            />


            <div
              className="
                absolute
                top-0
                -left-full
                w-1/2
                h-full
                bg-gradient-to-r
                from-transparent
                via-white/40
                to-transparent
                skew-x-12
                group-hover:left-[150%]
                transition-all
                duration-1000
              "
            />

            
            <div
              className="
                absolute
                bottom-0
                left-0
                right-0
                bg-gradient-to-t
                from-black/70
                to-transparent
                p-8
              "
            >
              <h2 className="text-white text-2xl font-bold">
                Vintage Collection
              </h2>

              <p className="text-amber-200 mt-2">
                Discover timeless craftsmanship
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default About
