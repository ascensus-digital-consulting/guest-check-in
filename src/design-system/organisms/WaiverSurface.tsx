import { Button } from '@/design-system/atoms/content/Button';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Panel } from '@/design-system/atoms/content/Panel';
import { Container } from '@/design-system/atoms/layout/Container';
import { waiverParagraphs } from './waiverText';

export type WaiverSurfaceViewModel = {
  guestName: string;
  onAgree: () => void;
};

export function WaiverSurface({
  viewModel,
}: Readonly<{
  viewModel: WaiverSurfaceViewModel;
}>) {
  return (
    <Container>
      <Heading>Sign the waiver</Heading>
      <div className="flex w-full flex-col gap-8">
        <Panel>
          <div className="grid gap-6 text-left text-base">
            {waiverParagraphs(viewModel.guestName).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Panel>
        <div className="flex justify-center">
          <Button type="button" onClick={viewModel.onAgree}>
            Agree
          </Button>
        </div>
      </div>
    </Container>
  );
}
