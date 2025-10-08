import React, { useEffect } from 'react'
import { assets } from '../assets/assets'
import moment from 'moment'                   //  hum time ko thik se show karwane ke liye ek npm ka package ko use kr rahe hai jo ki hai moment => npm install moment uske baad hum iss package ko import kr rahe hai yaha pe or isko niche mai use kiye hai // isko hum sabse pehle sidebar.jsx file mai use kiye hai or uss time he install kr liye thae package 
import Markdown from 'react-markdown'        // hum abhi terminal mai react-markdown package ko install kiye => npm install react-markdown and uss package ko yaha import kiye hai and iss package se humara jo message generate hoga uska font decide kr rahe hai means styling add kr raha hai hamare ai generated text mai and  iske baad or ek package install kiye => npm install prismjs   
import Prism from 'prismjs'                      // hum abhi terminal mai ek package install kiye => npm install prismjs or usko yaha import kr rahe hai or isse humare ai generated message mai jab code generate krwayenge toh uss code ko color full banayega

const Message = ({message}) => {

  useEffect(()=> {                        //  yaha hum prism package ke liye useEffect method ko use kiye hai or isko likhne ke baad code colorfull hojayega
    Prism.highlightAll()
  },[message.content])

  return (
    <div className={`flex items-start my-4 gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
      {message.role === "user" ? (
        <div className='flex flex-col gap-2 p-2 px-4 bg-slate-50 dark:bg-[#57317C]/30 border-[#80609F]/30 rounded-md max-w-2xl'>
          <p className='text-sm dark:text-primary'>{message.content}</p>
          <span className='text-xs text-gray-400 dark:text-[#B1A6C0]'>
            {moment(message.timestamp).fromNow()}</span>                {/* isse hum time show karwa rahe hai hum chat kab kiye hai or isse kitne din pehle message kiye thae wo show hoga and yaha hum moment package ko bhi use kiye hai  */}
        </div>
      )
      :
      (
        <div className='inline-flex flex-col gap-2 p-2 px-4 max-w-2xl bg-primary/20 dark:bg-[#57317C]/30 border border-[#80609F]/30 rounded-md my-4'>           {/*  yaha iss div mai hum ai generated response ko show karwayenge */}
          {message.isImage ? (
            <img src={message.content} alt="" className='w-full max-w-md mt-2 rounded-md'/>
          ):
          (
            <div className='text-sm dark:text-primary reset-tw'>
              <Markdown>{message.content}</Markdown>             {/* and yaha pe hum react-markdown package ko use kiye hai and yahi pe ai generated message show hoga or uska font sahi karne ke liye hum yeh markdown package ko yaha use kiye hai */}
            </div>
          )}
          <span className='text-xs text-gray-400 dark:text-[#B1A6C0]'>{moment(message.timestamp).fromNow()}</span>              {/* isse hum time show karwa rahe hai hum chat kab kiye hai  or isse kitne din pehle message kiye thae wo show hoga and yaha hum moment package ko bhi use kiye hai */}
        </div>
      )
    }
    {message.role === "user" && (
        <img src={assets.user_icon} alt="user" className='w-8 rounded-full'/>                                //  yeh jo user message kr rah ahai uske user icon ke liye hai yeh 
    )}

    </div>
  )
};

export default Message;


