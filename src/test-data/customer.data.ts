
export interface CustomerData {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  ssn: string;
  username: string;
  password: string;
}

export function generateCustomerData(): CustomerData {
  const uniqueId = `${Date.now()}${crypto.randomUUID().replace(/-/g, '')}`;

  const suffix = uniqueId.slice(-10);

  return {
    firstName: `Manish${suffix}`,
    lastName: `QA${suffix}`,
    street: '100 Test Street',
    city: 'Perth',
    state: 'WA',
    zipCode: '6000',
    phoneNumber: '0400000000',
    ssn: uniqueId.slice(-9),
    username: `manishqa${suffix}`,
    password: 'Test@12345',
  };
}
