
import { ReactNode } from "react"


type Props = {
   children: ReactNode
   type: "button" | "submit" | "reset",
   onClick?: () => void
   className?: string
}
export const ButtonSuccess = ({ children, type, onClick, className }: Props) => {
   return (
       <button className={`text-sm bg-lime-600 text-white rounded-md py-2 px-4 hover:bg-green-700 font-bold ${className}`}
           type={type} onClick={() => { if (onClick) onClick() }}>
                    {children}
       </button>
   )
}


export const ButtonWarning = ({ children, type, onClick, className }: Props) => {
   return (
       <button className={`text-sm bg-yellow-500 text-white rounded-md py-2 px-4 hover:bg-yellow-600 font-bold ${className}`}
           type={type} onClick={() => { if (onClick) onClick() }}>
           {children}
       </button>
   )
}


export const ButtonDanger = ({ children, type, onClick, className }: Props) => {
   return (
       <button className={`text-sm bg-red-600 text-white rounded-md py-2 px-4 hover:bg-red-700 font-bold ${className}`}
           type={type} onClick={() => { if (onClick) onClick() }}>
           {children}
       </button>
   )
}


export const ButtonAstaga = ({ children, type, onClick, className }: Props) => {
   return (
       <button className={`text-sm bg-white/60 text-white rounded-md border border-white  py-2 px-4 hover:bg-white/40 font-bold ${className}`}
           type={type} onClick={() => { if (onClick) onClick() }}>
           {children}
       </button>
   )
}



export const DangerOutlineButton = ({ children, type, onClick, className }: Props) => {
   return (
       <button className={`text-sm bg-blue-800 text-white rounded-md border border-lime-200  py-2 px-4 hover:bg-blue-600 font-bold ${className}`}
           type={type} onClick={() => { if (onClick) onClick() }}>
           {children}
       </button>
   )
}


export const OutlineInfoButton = ({ children, type, onClick, className }: Props) => {
   return (
       <button className={`text-sm bg-black/60 text-white rounded-md border border-yellow-200  py-2 px-4 hover:bg-yellow-900 font-bold ${className}`}
           type={type} onClick={() => { if (onClick) onClick() }}>
           {children}
       </button>
   )
}

export const OutlineSuccesButton = ({ children, type, onClick, className }: Props) => {
   return (
       <button className={`text-sm bg-lime-900 text-white rounded-md border border-yellow-700  py-2 px-4 hover:bg-green-800 font-bold ${className}`}
           type={type} onClick={() => { if (onClick) onClick() }}>
           {children}
       </button>
   )
}

