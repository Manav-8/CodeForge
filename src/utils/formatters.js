export function getFirstName(user) {
  if (user?.displayName) return user.displayName.split(' ')[0]
  if (user?.email) return user.email.split('@')[0]
  return 'coder'
}

export function shortDate(timestamp) {
  if (!timestamp?.toDate) return 'just now'
  return timestamp.toDate().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })
}
