import React, { useState } from 'react';
import ConsentScreen from './ConsentScreen';
import MobileInput from './MobileInput';
import OTPInput from './OTPInput';

// TODO: Integrate with Firebase Auth for real OTP

export default function AuthenticationFlow({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [step, setStep] = useState<'mobile' | 'otp' | 'consent'>('mobile');
  const [mobile, setMobile] = useState('');

  const handleMobileSubmit = (mob: string) => {
    setMobile(mob);
    setStep('otp');
    // TODO: Trigger OTP send via Firebase
  };

  const handleOTPSubmit = (otp: string) => {
    // TODO: Verify OTP via Firebase
    setStep('consent');
  };

  const handleConsent = () => {
    onAuthenticated();
  };

  if (step === 'mobile') return <MobileInput onSubmit={handleMobileSubmit} />;
  if (step === 'otp') return <OTPInput onSubmit={handleOTPSubmit} mobile={mobile} />;
  if (step === 'consent') return <ConsentScreen onAccept={handleConsent} />;
  return null;
}
