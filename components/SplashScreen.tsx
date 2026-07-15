"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

export function SplashScreen(){
  const [visible,setVisible]=useState(true);
  useEffect(()=>{if(sessionStorage.getItem("aegis-welcomed")){setVisible(false);return;}const timer=window.setTimeout(()=>{sessionStorage.setItem("aegis-welcomed","1");setVisible(false)},1550);return()=>window.clearTimeout(timer)},[]);
  return <AnimatePresence>{visible&&<motion.div className="splash" initial={{opacity:1}} exit={{opacity:0,scale:2.03,filter:"blur(4px)"}} transition={{duration:.55,ease:"easeInOut"}} aria-label="Loading Aegis Academy"><motion.div className="splash-orbit" animate={{rotate:360}} transition={{duration:9,repeat:Infinity,ease:"linear"}}/><motion.div className="splash-content" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.6}}><div className="splash-mark"><BrandLogo compact/></div><strong>Aegis Academy</strong><span>Building Future-Ready Students.</span><i/></motion.div></motion.div>}</AnimatePresence>
}
