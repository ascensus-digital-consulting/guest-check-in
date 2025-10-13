import type { Submittable, RegisterToShootInputs } from '@/src/types/component';

const RegisterToShoot = (props: Submittable<RegisterToShootInputs>) => {
  const { submitHandler } = props;
  console.log('submitHandler', submitHandler);
  return (
    <div>
      <h1>Finalize</h1>
    </div>
  );
};

export { RegisterToShoot };
