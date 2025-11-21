export function validateCandidate(data: any) {
  const errors: string[] = []

  if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
    errors.push("Name is required")
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Valid email is required")
  }

  if (data.experienceYears === undefined || data.experienceYears < 0 || data.experienceYears > 100) {
    errors.push("Experience years must be between 0 and 100")
  }

  if (!data.skills || typeof data.skills !== "string" || data.skills.trim().length === 0) {
    errors.push("Skills are required")
  }

  if (!data.location || typeof data.location !== "string" || data.location.trim().length === 0) {
    errors.push("Location is required")
  }

  const validStatuses = ["applied", "interviewed", "placed", "rejected"]
  if (data.status && !validStatuses.includes(data.status)) {
    errors.push("Invalid status")
  }

  return errors
}
