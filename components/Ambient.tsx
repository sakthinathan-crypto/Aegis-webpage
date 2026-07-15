"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { MouseEvent } from "react";

export function Ambient(){
 const x=useSpring(useMotionValue(0),{stiffness:45,damping:18}), y=useSpring(useMotionValue(0),{stiffness:45,damping:18});
 const move=(e:MouseEvent<HTMLElement>)=>{const box=e.currentTarget.getBoundingClientRect();x.set((e.clientX-box.left-box.width/2)/18);y.set((e.clientY-box.top-box.height/2)/18)};
 return <div className="ambient" onMouseMove={move} aria-hidden="true"><motion.i className="ambient-orb orb-a" style={{x,y}}/><motion.i className="ambient-orb orb-b" animate={{y:[0,-24,0],x:[0,13,0]}} transition={{duration:9,repeat:Infinity,ease:"easeInOut"}}/><i className="ambient-grid"/></div>
}
