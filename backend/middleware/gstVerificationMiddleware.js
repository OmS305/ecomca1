export const checkGSTFormat = (req, res, next) => {
  const { gstNumber } = req.body;
  
  if (!gstNumber) {
    return res.status(400).json({ message: 'GST number is required' });
  }

  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  
  if (!gstRegex.test(gstNumber.toUpperCase())) {
    return res.status(400).json({ 
      message: 'Invalid GST format',
      isVerified: false 
    });
  }

  // Mock GST verification logic
  req.gstVerified = true;
  next();
};

export const mockGSTVerification = async (gstNumber) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Mock verification: GST numbers starting with specific state codes are "verified"
  const stateCode = gstNumber.substring(0, 2);
  const verifiedStates = ['27', '29', '06', '09', '24'];
  
  return {
    isValid: true,
    isVerified: verifiedStates.includes(stateCode),
    businessName: 'Mock Business Name',
    registrationDate: '2020-01-01'
  };
};
