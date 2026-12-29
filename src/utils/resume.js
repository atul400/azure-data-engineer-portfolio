export async function checkResumeExists(path = '/resume.pdf') {
  try {
    const response = await fetch(path, { method: 'HEAD', cache: 'no-store' })
    if (!response.ok) return false
    const contentType = response.headers.get('content-type') || ''
    // Ensure a SPA fallback HTML page isn't mistakenly treated as a PDF file.
    if (contentType.includes('text/html')) return false
    return true
  } catch {
    return false
  }
}

export async function handleResumeAction({ path = '/resume.pdf', mode = 'download', onMissing, onSuccess }) {
  const exists = await checkResumeExists(path)
  if (!exists) {
    onMissing?.(
      'Resume PDF not found at public/resume.pdf. Please add your resume.pdf file to the public folder and redeploy or refresh.'
    )
    return false
  }

  if (mode === 'view') {
    window.open(path, '_blank', 'noopener,noreferrer')
    onSuccess?.('Opened resume.pdf in a new tab.')
    return true
  }

  const link = document.createElement('a')
  link.href = path
  link.download = 'Atul_Suryavanshi_Azure_Data_Engineer_Resume.pdf'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  onSuccess?.('Resume download started.')
  return true
}
