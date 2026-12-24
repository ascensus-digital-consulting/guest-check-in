'use client';

import { Button } from '@/design-system/atoms/content/Button';
import { Checkbox } from '@/design-system/atoms/content/Checkbox';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Input } from '@/design-system/atoms/content/Input';
import { Label } from '@/design-system/atoms/content/Label';
import { Panel } from '@/design-system/atoms/content/Panel';
import { Container } from '@/design-system/atoms/layout/Container';
import { FormField } from '@/design-system/molecules/FormField';

export type WaiverSurfaceFieldViewModel = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export type WaiverSurfaceAgreementViewModel = {
  checked: boolean;
  error?: string;
  onChange: (checked: boolean) => void;
};

export type WaiverSurfaceViewModel = {
  guestName: string;
  emailField: WaiverSurfaceFieldViewModel;
  phoneNumberField: WaiverSurfaceFieldViewModel;
  agreement: WaiverSurfaceAgreementViewModel;
  onAgree: () => void;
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
  const agreementErrorId = viewModel.agreement.error
    ? 'waiver-agreement-error'
    : undefined;

  return (
    <Container>
      <Heading>Sign the waiver</Heading>
      <form
        className="flex w-full flex-col gap-8"
        onSubmit={(event) => {
          event.preventDefault();
          viewModel.onAgree();
        }}
      >
        <div className="flex w-full gap-8">
          <div className="min-w-0 flex-1">
            <FormField label="Email" error={viewModel.emailField.error}>
              {(field) => (
                <Input
                  {...field}
                  autoComplete="email"
                  inputMode="email"
                  type="email"
                  value={viewModel.emailField.value}
                  onChange={(event) =>
                    viewModel.emailField.onChange(event.target.value)
                  }
                />
              )}
            </FormField>
          </div>
          <div className="min-w-0 flex-1">
            <FormField
              label="Phone number"
              error={viewModel.phoneNumberField.error}
            >
              {(field) => (
                <Input
                  {...field}
                  autoComplete="tel"
                  inputMode="tel"
                  type="tel"
                  value={viewModel.phoneNumberField.value}
                  onChange={(event) =>
                    viewModel.phoneNumberField.onChange(event.target.value)
                  }
                />
              )}
            </FormField>
          </div>
        </div>
        <Panel>
          <div className="grid gap-3 text-left text-base">
            {waiverParagraphs(viewModel.guestName).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Panel>
        <div className="grid gap-3">
          <Label className="items-start gap-3 text-base">
            <Checkbox
              aria-describedby={agreementErrorId}
              aria-invalid={Boolean(viewModel.agreement.error)}
              checked={viewModel.agreement.checked}
              className="mt-0.5"
              required
              onCheckedChange={(checked) =>
                viewModel.agreement.onChange(checked === true)
              }
            />
            I have read and agree to the waiver
          </Label>
          {viewModel.agreement.error && (
            <p className="text-base text-destructive" id={agreementErrorId}>
              {viewModel.agreement.error}
            </p>
          )}
        </div>
        <div className="flex justify-center">
          <Button type="submit">Agree</Button>
        </div>
      </form>
    </Container>
  );
}
