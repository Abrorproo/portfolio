import { profile } from '../data.js'

// Rasm bo‘lmasa — monogramma.
export default function Portrait() {
  if (profile.photo) {
    return <img src={profile.photo} alt={profile.fullName} className="aspect-[3/4] w-full object-cover object-top" />
  }
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label={`${profile.fullName} monogrammasi`} className="w-full drop-shadow-[0_14px_30px_rgb(0_0_0/0.35)]">
      <circle cx="150" cy="150" r="146" fill="#d5ff2f" />
      <circle cx="150" cy="150" r="128" fill="none" stroke="#161cc4" strokeWidth="2" strokeDasharray="4 8" />
      <text x="150" y="202" textAnchor="middle" fill="#161cc4" fontSize="150" style={{ fontFamily: 'var(--font-display)' }}>
        {profile.initials}
      </text>
    </svg>
  )
}
