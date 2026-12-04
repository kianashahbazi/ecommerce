import {Button , Card , Heading3  , Text , Link} from '../atoms';
import type { LoginProps } from "../../types";
import { InputField } from '../molecules';
export function Login({
    username ,password , onUsernameChange , onPasswordChange , onSubmit,

} : LoginProps){
    
        return(
            <Card className='flex flex-col items-stretch justify-start p-6 w-full sm:w-64 md:w-80 lg:w-120'>
                <div className='w-full flex flex-col items-center gap-6 mb-6'>
                    <Heading3 className='flex w-full items-center justify-center text-center'>
                        Log In
                    </Heading3>
                    <Text size='sm' className='flex items-center justify-center text-center w-full'>
                        Lorem ipsum dolor sit amet adipisicing elit.
                    </Text>
                </div>
                <form className='w-full flex flex-col gap-4' onSubmit={onSubmit}>
                    
                    <InputField
                        label='Username*'
                        className='w-full'
                        id='username'
                        size='md'
                        type='text'
                        isValid={false}
                        error="this is sample error messages"
                        placeholder='Username' value={username} onChange={onUsernameChange}/>
                       
                    <InputField label='Password*' link={<Link href='#' size='sm' underline>Forgot your password?</Link>} id='password' size='md' placeholder='Password' type='password' className='flex items-center justify-between mb-4' isValid={false} error="this is sample error messages" value={password} onChange={onPasswordChange}/>
                    <Button className='w-full' size='lg' type='submit'>Log In</Button>
                </form>
            </Card>
        );
}
