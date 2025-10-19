import React from 'react'
import ProfileCard from'./ProfileCard'
export default function ProfileContainer() {
    const profiles =
    [
      {name: "Alex", age: 30, bio: "A software engineer who loves to hiking." },
      {name: "Nikki", age: 40, bio: "A designer passionate about photograpy." },
      {name: "Taylor", age: 45, bio: "A doctor who loves practising medicine." },  
    ]

return (
    <div>
        {profiles.map ((profile,index) => (
           <ProfileCard
                key ={index}
                name={profile.name}
                age={profile.age}
                bio={profile.bio}
               />

        ))}
    </div>
)
}