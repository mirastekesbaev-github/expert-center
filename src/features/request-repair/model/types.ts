export type RepairRequest = { name: string; phone: string; problem: string }

export type ValidationErrors = Partial<Record<keyof RepairRequest, string>>

/** A service picked elsewhere on the page; `key` changes on every pick. */
export type RequestTopic = { value: string; key: number }
