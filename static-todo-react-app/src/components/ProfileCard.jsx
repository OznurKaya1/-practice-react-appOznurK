import React from 'react'
import ProfileContainer from './ProfileContainer'
export default function ProfileCard({ name, age, bio}){
    return (
        <div className='profile-card'>
            <p className= "card-item">Name: { name }</p>
            <p className = "card-item">Age: { age }</p>
            <p className= "card-item">Bio: { bio }</p>
        </div>
    )
}