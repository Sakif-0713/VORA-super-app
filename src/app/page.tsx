import { redirect } from 'next/navigation';

export default function LandingPage() {
  // For now, redirect straight to the home dashboard
  // Later this can be a beautiful marketing page
  redirect('/home');
}
