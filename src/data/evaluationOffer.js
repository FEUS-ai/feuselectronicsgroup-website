import offer from './evaluationOffer.json'

export const EVALUATION_OFFER = offer
export const GUEST_PREVIEW_URL = offer.destinations.guest_preview
export const SANDBOX_SIGNUP_URL = offer.destinations.sandbox_signup
export const ENTERPRISE_INTAKE_URL = offer.destinations.enterprise_intake
export const ENTERPRISE_CONTACT_URL = '/contact?type=adoption#contact-form'
export const EVALUATION_LANDING_URL = offer.destinations.evaluation_landing
export const PRICING_URL = offer.destinations.pricing
export const GUEST_PREVIEW_LABEL = 'Explore as a guest'
export const SANDBOX_LABEL = offer.offers.free_sandbox.label
export const ENTERPRISE_LABEL = offer.offers.enterprise_evaluation.label
