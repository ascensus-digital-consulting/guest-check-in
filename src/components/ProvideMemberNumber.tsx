import type {
  Submittable,
  ProvideMemberNumberInputs,
} from '@/src/types/component';
import { provideMemberNumberValidator } from '@/src/types/component';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/src/components/ui/form';
import { Input } from '@/src/components/ui/input';
import { Button } from '@/src/components/ui/button';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const ProvideMemberNumber = (props: Submittable<ProvideMemberNumberInputs>) => {
  const { submitHandler } = props;

  const form = useForm<ProvideMemberNumberInputs>({
    resolver: zodResolver(provideMemberNumberValidator),
    defaultValues: {
      memberNumber: '',
    },
    mode: 'onChange',
  });

  return (
    <div>
      <h1>Member Id</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(submitHandler)}>
          <FormField
            control={form.control}
            name="memberNumber"
            render={({ field }) => (
              <FormItem>
                <div>
                  <FormLabel>Member number</FormLabel>
                </div>
                <div>
                  <FormControl>
                    <Input placeholder="123456" {...field} />
                  </FormControl>
                </div>
                <div>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
          <Button type="submit">Submit</Button>
        </form>
      </Form>
    </div>
  );
};

export { ProvideMemberNumber };
