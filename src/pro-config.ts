// Annual prices in MZN.
export const plans = [
  { id: 'individual', name: ['Individual', 'Individual'], price: 1200, devices: ['1 computador', '1 computer'] },
  { id: 'school', name: ['Escola', 'School'], price: 6000, devices: ['até 10 computadores', 'up to 10 computers'] },
] as const

// Public payment details approved by the merchant.
// Each URL must be a separate verified one-year purchase for the matching plan.
export const payment = {
  open: true,
  contact: 'danielmarcos173@gmail.com',
  individual: { price: 1200, checkout: '' },
  school: { price: 6000, checkout: '' },
  bci: { nib: '000800002080651710195', beneficiary: 'Daniel Marcos Domingos Manganhe' },
}
