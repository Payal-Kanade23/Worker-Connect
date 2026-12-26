import React from 'react';
import { useAuth } from '../../../context/authContext';
import Profile from './Profile';
function LoadProfile() {
    const { user } = useAuth();

if (!user) {
  return <div >Loading...</div>;
}
return(

<div className='bg-[#F0FAF9]'>
<Profile user={user} />;
  </div>
)

}

export default LoadProfile;
