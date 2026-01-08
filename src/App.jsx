
import './App.css'
import ReusableForm from './components/ReusableForm/ReusableForm'
// import HookForm from './components/HookForm/HookForm'
// import RefFrom from './components/RefForm/RefFrom'
// import StatefulForm from './components/StatefulForm/StatefulForm'
// import SimpleFrom from './components/SimpleForm/SimpleFrom'

function App() {

   const handleSingUpSubmit = data =>{
        console.log('sign up data', data)
    }
  const handleUpdateProfile = data =>{
    console.log('update profile', data)
  }

  return (
    <>
      
      <h1>Vite + React</h1>
      {/* <SimpleFrom></SimpleFrom> */}
      {/* <StatefulForm></StatefulForm> */}
      {/* <RefFrom></RefFrom> */}
       {/* <HookForm></HookForm> */}
       <ReusableForm formTitle={'Sign UP'} handleSubmit={handleSingUpSubmit}>
        <div>
          <h2>Sing Up</h2>
          <p>Please sign up right now</p>
        </div>
       </ReusableForm>
       <ReusableForm formTitle={'Profile Update'} handleSubmit={handleUpdateProfile} submitBtnText='Update'>
        <div>
          <h2>update profile</h2>
          <p>always keep your profile updated</p>
        </div>
       </ReusableForm>
    </>
  )
}

export default App
