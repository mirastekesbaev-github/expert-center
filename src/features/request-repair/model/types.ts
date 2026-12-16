export type RepairRequest = { name: string; phone: string; problem: string }

/** What is wrong with a field; the form turns it into text in the page's language. */
export type ValidationError = 'required' | 'invalid' | 'short' | 'long'

export type ValidationErrors = Partial<Record<keyof RepairRequest, ValidationError>>
