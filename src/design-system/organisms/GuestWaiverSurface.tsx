import { Button } from '@/design-system/atoms/content/Button';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Input } from '@/design-system/atoms/content/Input';
import { Panel } from '@/design-system/atoms/content/Panel';
import { Container } from '@/design-system/atoms/layout/Container';
import { FormField } from '@/design-system/molecules/FormField';
import { guestWaiverParagraphs } from './waiverText';

export function GuestWaiverSurface({
  licenceName,
  onAgree,
}: Readonly<{
  licenceName: { firstName: string; lastName: string };
  onAgree: () => void;
}>) {
  return (
    <Container>
      <Heading>Sign the waiver</Heading>
      <div className="flex w-full flex-col gap-8">
        <div className="flex w-full gap-8">
          <div className="min-w-0 flex-1">
            <FormField label="First name">
              {(field) => (
                <Input
                  {...field}
                  value={licenceName.firstName}
                  autoComplete="given-name"
                />
              )}
            </FormField>
          </div>
          <div className="min-w-0 flex-1">
            <FormField label="Last name">
              {(field) => (
                <Input
                  {...field}
                  value={licenceName.lastName}
                  autoComplete="family-name"
                />
              )}
            </FormField>
          </div>
        </div>
        <Panel>
          <div className="grid gap-6 text-left text-base">
            {guestWaiverParagraphs().map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Panel>
        <div className="flex justify-center">
          <Button type="button" onClick={onAgree}>
            Agree
          </Button>
        </div>
      </div>
    </Container>
  );
}
