import { useCallback } from 'react'
import DirectoryList from '../components/DirectoryList'
import { userService } from '../services/userService'

export default function StudentList() {
  const fetcher = useCallback(() => userService.getAllStudents(), [])
  return (
    <DirectoryList
      title="Student directory"
      subtitle="See who's currently on campus."
      fetcher={fetcher}
    />
  )
}
