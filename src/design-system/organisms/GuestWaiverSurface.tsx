import { Empty } from '@internal/empty';
import { Button } from '@/design-system/atoms/content/Button';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Input } from '@/design-system/atoms/content/Input';
import { Panel } from '@/design-system/atoms/content/Panel';
import { Container } from '@/design-system/atoms/layout/Container';
import { FormField } from '@/design-system/molecules/FormField';
import { guestWaiverParagraphs } from './waiverText';

export type GuestWaiverName = {
  firstName: string;
  lastName: string;
};

function fieldValue(fields: FormData, name: string): string {
  const value = fields.get(name);
  return typeof value === 'string' ? value : Empty;
}

export function GuestWaiverSurface({
  licenceName,
  onAgree,
}: Readonly<{
  licenceName: GuestWaiverName;
  onAgree: (guestName: GuestWaiverName) => void;
}>) {
  return (
    <Container>
      <Heading>Sign the waiver</Heading>
      <form
        className="flex w-full flex-col gap-8"
        onSubmit={(event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          onAgree({
            firstName: fieldValue(fields, 'firstName'),
            lastName: fieldValue(fields, 'lastName'),
          });
        }}
      >
        <div className="flex w-full gap-8">
          <div className="min-w-0 flex-1">
            <FormField label="First name">
              {(field) => (
                <Input
                  {...field}
                  name="firstName"
                  defaultValue={licenceName.firstName}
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
                  name="lastName"
                  defaultValue={licenceName.lastName}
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
          <Button type="submit">Agree</Button>
        </div>
      </form>
    </Container>
  );
}
