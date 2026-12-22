import { useEffect, useState } from 'react'
import { adminDeleteEnquiry, adminListEnquiries, type Enquiry } from '../../lib/api'
import { CONTACT_INTERESTS } from '../../data'
import { AdminNotice, AdminPanel } from './ui'

export default function EnquiriesPanel() {
  const [enquiries, setEnquiries] = useState<Enquiry[] | null>(null)
  const [error, setError] = useState('')

  const load = () => {
    setError('')
    adminListEnquiries()
      .then(setEnquiries)
      .catch((err) => {
        setEnquiries([])
        setError(err instanceof Error ? err.message : 'Could not load enquiries.')
      })
  }

  useEffect(() => {
    load()
  }, [])

  const remove = async (id: string) => {
    try {
      await adminDeleteEnquiry(id)
      setEnquiries((current) => (current ? current.filter((item) => item.id !== id) : current))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete the enquiry.')
    }
  }

  return (
    <AdminPanel title="Enquiries">
      {error && <AdminNotice tone="error">{error}</AdminNotice>}
      {enquiries === null && <p className="admin-empty">Loading enquiries...</p>}
      {enquiries && enquiries.length === 0 && (
        <div className="admin-empty">
          No enquiries yet. New enquiries arrive from the contact form and are grouped by interest:{' '}
          {CONTACT_INTERESTS.join(', ')}.
        </div>
      )}
      {enquiries && enquiries.length > 0 && (
        <ul className="admin-enquiries">
          {enquiries.map((enquiry) => (
            <li className="admin-enquiry" key={enquiry.id}>
              <div className="admin-enquiry__head">
                <div>
                  <strong>{enquiry.name}</strong>
                  <span className="admin-meta">
                    {enquiry.email} · {enquiry.interest} · {new Date(enquiry.createdAt).toLocaleString('en-GB')}
                  </span>
                </div>
                <button
                  className="admin-textbtn admin-textbtn--danger"
                  type="button"
                  onClick={() => remove(enquiry.id)}
                >
                  Delete
                </button>
              </div>
              {enquiry.subject && <p className="admin-meta">Subject: {enquiry.subject}</p>}
              <p className="admin-enquiry__message">{enquiry.message}</p>
            </li>
          ))}
        </ul>
      )}
    </AdminPanel>
  )
}
