import { getApp, firestoreDb } from './firebase'
import { reportError } from './observability'

export interface InquiryInput {
  interest: string
  fullName: string
  email: string
  phone?: string
  country?: string
  message?: string
}

export class InquiryError extends Error {}

// The Firestore SDK is loaded via dynamic import, so it only lands in the
// /inquiry route chunk (per 01 / inquiry §4). Only the app init stays eager.
export async function submitInquiry(input: InquiryInput): Promise<void> {
  try {
    const { addDoc, collection, getFirestore, serverTimestamp } = await import('firebase/firestore')
    const db = firestoreDb ? getFirestore(getApp(), firestoreDb) : getFirestore(getApp())
    // Firestore rejects documents holding `undefined`, and the form sends every optional
    // field as `|| undefined` — without this, a blank phone number fails the whole enquiry.
    const fields = Object.fromEntries(Object.entries(input).filter(([, value]) => value !== undefined))
    await addDoc(collection(db, 'inquiries'), {
      ...fields,
      consent: true,
      createdAt: serverTimestamp(),
    })
  } catch (error) {
    // Swallowed until now: the form shows a generic message and nobody hears about it.
    reportError(error, { where: 'submitInquiry' })
    throw new InquiryError('We could not send your enquiry right now. Please try again in a moment.')
  }
}
