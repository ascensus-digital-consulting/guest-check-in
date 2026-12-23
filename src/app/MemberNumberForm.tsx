'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/design-system/atoms/content/Button';
import { Input } from '@/design-system/atoms/content/Input';
import { ControlledFormField } from '@/design-system/molecules/ControlledFormField';
import { memberNumberSchema, type MemberNumberValues } from './member-number';

export function MemberNumberForm() {
  const [submittedMemberNumber, setSubmittedMemberNumber] = useState<
    string | null
  >(null);
  const { control, handleSubmit } = useForm<MemberNumberValues>({
    resolver: zodResolver(memberNumberSchema),
    defaultValues: { memberNumber: '' },
  });

  if (submittedMemberNumber) {
    return (
      <p className="text-xl">
        Member number{' '}
        <span className="font-medium">{submittedMemberNumber}</span> recorded.
      </p>
    );
  }

  return (
    <div className="grid gap-8">
      <p className="text-lg text-muted-foreground">
        Enter the member number for this visit.
      </p>
      <form
        noValidate
        className="grid gap-8"
        onSubmit={handleSubmit((values) => {
          setSubmittedMemberNumber(values.memberNumber);
        })}
      >
        <ControlledFormField
          name="memberNumber"
          control={control}
          label="Member number"
        >
          {(controlProps) => (
            <Input autoComplete="off" placeholder="123456" {...controlProps} />
          )}
        </ControlledFormField>
        <Button type="submit" className="w-full">
          Continue
        </Button>
      </form>
    </div>
  );
}
