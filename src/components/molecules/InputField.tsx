import type { InputFieldProps } from "../../types";
import { Label , Input, Text } from "../atoms";
export function InputField({label , link, isValid, error , ...inputProps} : InputFieldProps){
return(
    <div className="w-full flex flex-col">
        <div className="flex items-center justify-between mb-3 gap-3">
            <Label>{label}</Label>
            {link && <div>{link}</div>}
        </div>
        <Input {...inputProps} />
         {!isValid && (
            <Text size='sm' className='text-red-600'>
                {error}
            </Text>
        )}
    </div>
)
}
