'use client';

import { useState } from 'react';
import { ScanId } from '@/src/components/ScanId';
import { AcceptTerms } from '@/src/components/AcceptTerms';
import { RegisterToShoot } from '@/src/components/RegisterToShoot';
import { Summarize } from '@/src/components/Summarize';
import { ProvideMemberNumber } from '@/src/components/ProvideMemberNumber';
import type {
  ProvideMemberNumberInputs,
  AcceptTermsInputs,
  RegisterToShootInputs,
  ScanIdInputs,
} from '@/src/types/component';

enum Steps {
  PROVIDE_MEMBER_NUMBER,
  SCAN_ID,
  ACCEPT_TERMS,
  REGISTER_TO_SHOOT,
  SUMMARIZE,
}

const CheckIn = () => {
  const [step, setStep] = useState<Steps>(Steps.PROVIDE_MEMBER_NUMBER);

  const provideMemberNumberSubmitHandler = (
    props: ProvideMemberNumberInputs
  ) => {
    const { memberNumber } = props;
    console.log('memberNumber', memberNumber);
    setStep(Steps.SCAN_ID);
  };

  const acceptTermsSubmitHandler = (props: AcceptTermsInputs) => {
    const { termsAccepted } = props;
    console.log('termsAccepted', termsAccepted);
    setStep(Steps.SCAN_ID);
  };

  const registerToShootSubmitHandler = (props: RegisterToShootInputs) => {
    const { memberNumber, guestId } = props;
    console.log('memberNumber', memberNumber);
    console.log('guestId', guestId);
    setStep(Steps.SCAN_ID);
  };

  const scanIdSubmitHandler = (props: ScanIdInputs) => {
    const { firstName, lastName, hash } = props;
    console.log('firstName', firstName);
    console.log('lastName', lastName);
    console.log('hash', hash);
    setStep(Steps.SCAN_ID);
  };

  const stateMachine = (step: Steps) => {
    switch (step) {
      case Steps.PROVIDE_MEMBER_NUMBER:
        return (
          <ProvideMemberNumber
            submitHandler={provideMemberNumberSubmitHandler}
          />
        );
      case Steps.SCAN_ID:
        return <ScanId submitHandler={scanIdSubmitHandler} />;
      case Steps.ACCEPT_TERMS:
        return <AcceptTerms submitHandler={acceptTermsSubmitHandler} />;
      case Steps.REGISTER_TO_SHOOT:
        return <RegisterToShoot submitHandler={registerToShootSubmitHandler} />;
      case Steps.SUMMARIZE:
        return <Summarize />;
    }
  };

  return stateMachine(step);
};

export { CheckIn };
