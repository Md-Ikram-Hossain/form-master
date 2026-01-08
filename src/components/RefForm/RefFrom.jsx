import { useEffect, useRef } from "react";



const RefFrom = () => {
    const nameRef= useRef(null)
    const emailRef= useRef(null)
    const passwordRef = useRef(null)

    useEffect( () =>{
        nameRef.current.focus();
    }, [])

    const handleSubmit = e =>{
        e.preventDefault();
        console.log(nameRef.current.value);
        console.log(emailRef.current.value);
        console.log(passwordRef.current.value);
    }
    return (
        <div>
             <form onSubmit={handleSubmit}>
                <input ref={nameRef} type="text" name="name"></input>
                <br/>
                <input defaultValue={'rogoni@fgh.com'} ref={emailRef} type="email" name="email"></input>
                <br/>
                <input ref={passwordRef} type="text" name="phone"></input>
                <br />
               <input type="password"  value="password"/>
            </form>
        </div>
    );
};

export default RefFrom;