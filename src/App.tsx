import Profile from "./components/profile"
import "./App.css"

const profiles = [
  {
    name: "Jane Doe",
    job: "Teacher",
    gender: "female"
  },
  {
    name: "Jon Doe",
    job: "Doctor",
    gender: "male"
  },
  {
    name: "Jon Doe",
    job: "Teacher",
    gender: "unavailable"
  },
  {
    name: "Jon ",
    job: "agent",
    gender: "male"
  }
]

function App() {
  return (
    <div className="profile-container">
      {/* profiles.map() goes through each profile in the array */}
      {profiles.map((profile, index) => ( 
        <Profile
          key={index}
          name={profile.name}
          job={profile.job}
          gender={profile.gender}
        />
      ))}
    </div>
  )
}

export default App