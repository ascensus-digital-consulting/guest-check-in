import type { Submittable, ScanIdInputs } from '@/src/types/component';

const ScanId = (props: Submittable<ScanIdInputs>) => {
  const { submitHandler } = props;
  console.log('submitHandler', submitHandler);
  return (
    <div>
      <h1>Scan Id</h1>
    </div>
  );
};

export { ScanId };
