import type { ReactNode } from "react"
import type { InputProps } from "../atoms"
export interface InputFieldProps extends InputProps {
    label:string
    link?:ReactNode
    isValid?:boolean
    error?: string
}