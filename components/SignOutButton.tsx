import { signOutAction } from '@/features/auth/actions'

const SignOutButton = () => {
  return (
    <form action={signOutAction}>
      <button type="submit" className="text-sm text-red-500">Sign Out</button>
    </form>
  )
}

export default SignOutButton