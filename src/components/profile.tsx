import female from '../assets/female.png'
import male from '../assets/male-gender.png'
import unavailable from '../assets/unavailable.png'

type ProfileProps = {
  name: string
  job: string
  gender: string
}

function Profile({ name, job, gender }: ProfileProps) {

  const image =
    gender === 'male' ? male :
    gender === 'female' ? female :
    unavailable

  return (
    <section>
      <img src={image} alt={name} width="150" />
      <h2>My Profile</h2>
      <p>Name: {name}</p>
      <p>Job: {job}</p>
    </section>
  )
}

export default Profile