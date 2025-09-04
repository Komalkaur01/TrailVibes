import React from 'react'
import { AuthHeader } from '../../components/AuthHeader'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div>
      <AuthHeader/>
      <div>
        <Outlet/>
      </div>
    </div>
  )
}

export default AppLayout