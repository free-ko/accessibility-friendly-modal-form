import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Button,
  Input,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui";

const formSchema = z.object({
  name: z.string().min(2, "이름은 최소 2자 이상이어야 합니다"),
  email: z.email("올바른 이메일 주소를 입력해주세요"),
  career: z.string().min(2, "경력은 최소 2자 이상이어야 합니다"),
  link: z.email("올바른 링크를 입력해주세요"),
});

type FormData = z.infer<typeof formSchema>;

interface IModalFormProps {
  onClose?: () => void;
  onSubmit: (data: FormData) => void;
}

export const ModalForm = ({ onClose, onSubmit }: IModalFormProps) => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
        <FormField
          name="name"
          control={form.control}
          render={({ field }) => (
            <>
              <FormItem>
                <FormLabel className="text-md font-semibold">
                  이름 / 닉네임
                </FormLabel>
                <FormControl>
                  <Input placeholder="이름 / 닉네임" {...field} />
                </FormControl>
              </FormItem>
              <FormMessage role="alert" aria-live="polite" />
            </>
          )}
        />

        <FormField
          name="email"
          control={form.control}
          render={({ field }) => (
            <>
              <FormItem>
                <FormLabel className="text-md font-semibold">이메일</FormLabel>
                <FormControl>
                  <Input placeholder="이메일" {...field} />
                </FormControl>
              </FormItem>
              <FormMessage role="alert" aria-live="polite" />
            </>
          )}
        />

        <FormField
          name="career"
          control={form.control}
          render={({ field }) => (
            <>
              <FormItem>
                <FormLabel className="text-md font-semibold">
                  FE 경력 연차
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="FE 경력 연차" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="0-3">0-3년</SelectItem>
                    <SelectItem value="4-7">4-7년</SelectItem>
                    <SelectItem value="8">8년이상</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
              <FormMessage role="alert" aria-live="polite" />
            </>
          )}
        />

        <FormField
          name="link"
          control={form.control}
          render={({ field }) => (
            <>
              <FormItem>
                <FormLabel className="text-md font-semibold">
                  Github 링크(선택)
                </FormLabel>
                <FormControl>
                  <Input placeholder="링크" {...field} />
                </FormControl>
              </FormItem>
              <FormMessage role="alert" aria-live="polite" />
            </>
          )}
        />

        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
};
