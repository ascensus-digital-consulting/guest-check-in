'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/design-system/atoms/content/Button';
import { Checkbox } from '@/design-system/atoms/content/Checkbox';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Input } from '@/design-system/atoms/content/Input';
import { Label } from '@/design-system/atoms/content/Label';
import { Panel } from '@/design-system/atoms/content/Panel';
import { Container } from '@/design-system/atoms/layout/Container';
import { ControlledFormField } from '@/design-system/molecules/ControlledFormField';

const waiverFormSchema = z.object({
  email: z.email('Enter an email address, such as name@example.com'),
  phoneNumber: z
    .string()
    .trim()
    .refine((value) => value.replace(/\D/g, '').length >= 10, {
      message: 'Enter a phone number, such as 604-555-0148',
    }),
  agreed: z.boolean().refine((value) => value, {
    message: 'Agree to the waiver to continue',
  }),
});

export type WaiverFormValues = z.infer<typeof waiverFormSchema>;

export type WaiverSurfaceViewModel = {
  guestName: string;
  onAgree: (values: WaiverFormValues) => void;
};

function waiverParagraphs(guestName: string) {
  return [
    `I, ${guestName}, agree to the following terms as a guest of Richmond Rod and Gun Club.`,
    'I understand that participating in shooting sports and being present on club ranges involves inherent risks, including serious bodily injury and death. I voluntarily assume those risks.',
    'I will obey all range rules, posted notices, and directions from club staff, range officers, and the rangemaster. I will handle firearms, bows, airguns, and other equipment safely at all times, and I will wear required eye and ear protection.',
    "I will behave courteously, and I will not act in a way that interferes with another person's safe use of the facilities.",
    'I will keep firearms unloaded and cased until I am on the firing line, and I will treat every firearm as if it is loaded. I will not handle a firearm while anyone is downrange.',
    'I understand that the club may refuse service or remove anyone whose conduct is unsafe, disorderly, or in breach of club rules.',
    'I waive any claim against Richmond Rod and Gun Club and its staff, officers, directors, volunteers, and agents for loss, liability, injury, or damages arising from my use of club facilities or my participation in club activities, except where a waiver is prohibited by law.',
    'I confirm that the email address and phone number entered on this form are mine. The club may use them to contact me about this visit and this waiver.',
    'This waiver remains in effect for twelve months from the date I agree to it. After that date, or if I have never signed before, I must agree again before I may check in as a guest.',
    'I have read this waiver, I understand it, and I agree to its terms.',
  ];
}

export function WaiverSurface({
  viewModel,
}: Readonly<{
  viewModel: WaiverSurfaceViewModel;
}>) {
  const { control, handleSubmit } = useForm<WaiverFormValues>({
    resolver: zodResolver(waiverFormSchema),
    defaultValues: {
      email: '',
      phoneNumber: '',
      agreed: false,
    },
  });

  return (
    <Container>
      <Heading>Sign the waiver</Heading>
      <form
        className="flex w-full flex-col gap-8"
        noValidate
        onSubmit={handleSubmit((values) => viewModel.onAgree(values))}
      >
        <div className="flex w-full gap-8">
          <div className="min-w-0 flex-1">
            <ControlledFormField control={control} label="Email" name="email">
              {(field) => (
                <Input
                  {...field}
                  autoComplete="email"
                  inputMode="email"
                  type="email"
                />
              )}
            </ControlledFormField>
          </div>
          <div className="min-w-0 flex-1">
            <ControlledFormField
              control={control}
              label="Phone number"
              name="phoneNumber"
            >
              {(field) => (
                <Input
                  {...field}
                  autoComplete="tel"
                  inputMode="tel"
                  type="tel"
                />
              )}
            </ControlledFormField>
          </div>
        </div>
        <Panel>
          <div className="grid gap-6 text-left text-base">
            {waiverParagraphs(viewModel.guestName).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Panel>
        <Controller
          control={control}
          name="agreed"
          render={({ field, fieldState }) => {
            const agreementErrorId = fieldState.error
              ? 'waiver-agreement-error'
              : undefined;

            return (
              <div className="grid gap-3">
                <Label className="items-start gap-3 text-base">
                  <Checkbox
                    aria-describedby={agreementErrorId}
                    aria-invalid={Boolean(fieldState.error)}
                    checked={field.value}
                    className="mt-0.5"
                    name={field.name}
                    onBlur={field.onBlur}
                    onCheckedChange={(checked) =>
                      field.onChange(checked === true)
                    }
                    ref={field.ref}
                    required
                  />
                  I have read and agree to the waiver
                </Label>
                {fieldState.error && (
                  <p
                    className="text-base text-destructive"
                    id={agreementErrorId}
                  >
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            );
          }}
        />
        <div className="flex justify-center">
          <Button type="submit">Agree</Button>
        </div>
      </form>
    </Container>
  );
}
