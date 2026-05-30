import React from 'react'
import { Navigate, Outlet, useParams } from 'react-router-dom'
import type { Note } from '../types';


type Props={
    notes:Note[];
}

const Layout = ({notes}:Props) => {

    const {id}=useParams();

    const found = notes.find((i)=>i.id === id);

    if (!found) return <Navigate to="/" replace/>


  return (
    <Outlet context={found}/>
  )
}

export default Layout
