import type { Submittable, AcceptTermsInputs } from '@/src/types/component';

const AcceptTerms = (props: Submittable<AcceptTermsInputs>) => {
  const { submitHandler } = props;
  console.log('submitHandler', submitHandler);
  return (
    <div>
      <h1>Accept Terms</h1>
    </div>
  );
};

export { AcceptTerms };
