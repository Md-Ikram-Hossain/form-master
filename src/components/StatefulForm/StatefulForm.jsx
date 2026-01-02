import { useState } from "react";


const StatefulForm = () => {
    const [name, setname] = useState('rojoni')
    const [email, setEmail] = useState(null);
    const[password, setPassword] = useState(null)
    const[error, setError] = useState('')
    const handleSubmit = e =>{
        e.preventDefault();
        if(password.length<6){
            setError('password mush be 6 characters or longer')
        }
        else{
            setError('')
            console.log(name,email, password, )
        }
        
        
    }
    const handleEmailChange= e =>{
        console.log(e.target.value)
        setEmail(e.target.value);
    }
    const handlePasswordChange= e =>{
        setPassword(e.target.value);
    }
    const hanleNameChange = e =>{
        setname(e.target.value);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input value={name} onChange={hanleNameChange} type="text" name="name"></input>
                <br/>
                <input onChange={handleEmailChange} type="email" name="email"></input>
                <br/>
                <input onChange={handlePasswordChange} type="password" name="password" required></input>
                <br />
               <input type="submit"  value="submit"/>
               {
                error && <p>{error}</p>
               }
            </form>
        </div>
    );
};

export default StatefulForm;