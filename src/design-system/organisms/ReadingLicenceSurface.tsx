import { Heading } from '@/design-system/atoms/content/Heading';
import { Spinner } from '@/design-system/atoms/content/Spinner';
import { Container } from '@/design-system/atoms/layout/Container';

export function ReadingLicenceSurface() {
  return (
    <Container>
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-8"
      >
        <Heading>Reading your licence</Heading>
        <Spinner />
      </div>
    </Container>
  );
}
