import { useCallback } from 'react'
import DirectoryList from '../components/DirectoryList'
import { userService } from '../services/userService'

export default function AlumniList() {
  const fetcher = useCallback(() => userService.getAllAlumni(), [])
  return (
    <DirectoryList
      title="Alumni directory"
      subtitle="Find mentors by branch and class year."
      fetcher={fetcher}
    />
  )
}
