import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Hero() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const seconds = time.getSeconds() * 6;
  const minutes = time.getMinutes() * 6;
  const hours = time.getHours() * 30 + minutes / 12;

  return (
    <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden">

      {/* Analog Clock */}
      <div className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] border-8 border-orange-500 rounded-full opacity-20 flex items-center justify-center">

        {/* Hour Hand */}
        <div
          className="absolute w-2 h-24 bg-orange-500 origin-bottom"
          style={{
            transform: `rotate(${hours}deg) translateY(-50%)`
          }}
        ></div>

        {/* Minute Hand */}
        <div
          className="absolute w-1.5 h-36 bg-yellow-400 origin-bottom"
          style={{
            transform: `rotate(${minutes}deg) translateY(-50%)`
          }}
        ></div>

        {/* Second Hand */}
        <div
          className="absolute w-1 h-44 bg-white origin-bottom"
          style={{
            transform: `rotate(${seconds}deg) translateY(-50%)`
          }}
        ></div>

        {/* Center Dot */}
        <div className="w-4 h-4 bg-orange-500 rounded-full z-10"></div>
      </div>

      {/* Content */}
      <div className="relative text-center px-4 animate-slide-up">

        <h1 className="text-4xl md:text-7xl font-bold font-style-italic text-orange-500">
          TIME TO GET THINGS DONE
        </h1>

        <p className="text-lg md:text-2xl text-yellow-400 mt-4 max-w-xl mx-auto">
          Organize your tasks, manage your time, and stay productive every day.
        </p>

        <div className="flex justify-center space-x-4 mt-8">

          <Link
            to="/login"
            className="bg-orange-500 text-black font-semibold py-2 px-6 rounded-lg shadow-lg hover:bg-yellow-400 transition duration-300 transform hover:scale-110"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-yellow-400 text-black font-semibold py-2 px-6 rounded-lg shadow-lg hover:bg-orange-500 transition duration-300 transform hover:scale-110"
          >
            Register
          </Link>

        </div>
      </div>
    </section>
  );
}

export default Hero;