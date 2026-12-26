import { useEffect, useState } from 'react';
import doctor from "../../../assets/workers/doctor.png"
import carpenter from "../../../assets/workers/carpenter.png"
import plumber from "../../../assets/workers/plumber.png"
import wireman from "../../../assets/workers/wireman.png"
import teacher from "../../../assets/workers/teacher.png"
import painter from "../../../assets/workers/painter.png"
import mechanic from "../../../assets/workers/mechanic.png"
import chef from "../../../assets/workers/chef.png"

const WORKERS = [
  { role: 'Doctor', src: doctor, bg: 'bg-teal-100' },
    { role: 'Carpenter', src: carpenter, bg: 'bg-amber-100' },
   { role: 'Teacher', src: teacher, bg: 'bg-violet-100' },
  { role: 'Plumber', src: plumber, bg: 'bg-blue-100' },
  { role: 'Mechanic', src: mechanic, bg: 'bg-orange-100' },
  { role: 'Painter', src: painter, bg: 'bg-rose-100' },
   { role: 'Chef', src: chef, bg: 'bg-yellow-100' },

  { role: 'Wireman', src: wireman, bg: 'bg-lime-100' },
 
  
  
 
];

export default function WorkerAvatarCarousel() {
  const [active, setActive] = useState(0);
  const count = WORKERS.length;

  const move = (step: number) => setActive((current) => (current + step + count) % count);

  // Slide automatically every 3 seconds, unless the mouse is over the carousel
  useEffect(() => {
    
    const timer = setInterval(() => move(1), 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="flex flex-col items-center gap-6  pt-20"
     
    >
      <div className="relative h-120 w-full max-w-4xl overflow-hidden">
        {WORKERS.map((worker, i) => {
          // Shortest distance from the active card, so the list loops around
          let offset = i - active;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;

          const isActive = offset === 0;
          const visible = Math.abs(offset) <= 2;

          return (
            <button
              key={worker.role}
              type="button"
              onClick={() => setActive(i)}
              className="absolute left-1/2 top-4 w-80 -translate-x-1/2 transition-all duration-500 ease-out"
              style={{
                transform: `translateX(calc(-15% + ${offset * 300}px)) scale(${isActive ? 1.1 : 0.8})`,
                opacity: !visible ? 0 : isActive ? 1 : 0.5,
                zIndex: 10 - Math.abs(offset),
              }}
            >
                <img src={worker.src} alt={worker.role} className="h-full w-full object-contain object-bottom" />
             
              <p className={`mt-3 text-center text-sm ${isActive ? 'font-semibold' : 'text-gray-500'}`}>{worker.role}</p>
            </button>
          );
        })}
      </div>

     
    </div>
  );
}