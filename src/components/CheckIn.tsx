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
  const [memberNumber, setMemberNumber] = useState<string | null>();

  const provideMemberNumberSubmitHandler = (
    props: ProvideMemberNumberInputs
  ) => {
    const { memberNumber } = props;
    setMemberNumber(memberNumber);
    console.log('[CHK] memberNumber', memberNumber);
    setStep(Steps.SCAN_ID);
  };

  const scanIdSubmitHandler = (props: ScanIdInputs) => {
    const { data } = props;
    console.log('data', data);
    // TODO:
    // 1. Extract firstname and lastname
    // 2. Hash data
    // 3. Upsert guest id
    // 4. Check for required terms agreement
    // 5. Display waiver screen or reistration screen, depending on #4
    setStep(Steps.ACCEPT_TERMS);
  };

  const acceptTermsSubmitHandler = (props: AcceptTermsInputs) => {
    const { termsAccepted } = props;
    console.log('termsAccepted', termsAccepted);
    // TODO: add terms agreement timestamp to guest id record
    setStep(Steps.REGISTER_TO_SHOOT);
  };

  const registerToShootSubmitHandler = (props: RegisterToShootInputs) => {
    const { guestId } = props;
    console.log('memberNumber', memberNumber);
    console.log('guestId', guestId);
    // TODO: add guest checkin record
    setStep(Steps.SUMMARIZE);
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
