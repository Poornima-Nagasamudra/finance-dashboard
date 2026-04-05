import React from 'react'
import { useDispatch } from 'react-redux'
import { setRole } from '../features/userSlice'

const RoleSwitcher = () => {
    const dispatch = useDispatch()

  return (
    <div>
        <select onChange={(e) => dispatch(setRole(e.target.value as any))} className='border p-2'>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
        </select>
    </div>
  )
}

export default RoleSwitcher