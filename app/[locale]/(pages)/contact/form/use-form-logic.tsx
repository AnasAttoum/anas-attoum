import { useTranslations } from "next-intl";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { toasterError, toasterSuccess } from "@/components/toaster/toaster";
import { zodResolver } from "@hookform/resolvers/zod";
import { SendEmail } from "@/actions/contact";

export default function useFormLogic() {

    const t = useTranslations();

    const formSchema = z.object({
        name: z
            .string()
            .min(1, t("validation.required")),

        email: z
            .email(
                {
                    error: (issue) =>
                        issue.input === ""
                            ? t("validation.required")
                            : t("validation.invalid-email"),
                }),

        message: z
            .string()
            .min(1, t("validation.required")),
    });
    type FormValues = z.infer<typeof formSchema>;

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        defaultValues: { name: "", email: "", message: "" },
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormValues) => {
        try {
            await SendEmail(data);

            reset();
            toasterSuccess(t("toaster.success"));
        } catch {
            toasterError(t("toaster.error"));
        }
    }

    return {
        t,
        register,
        handleSubmit,
        onSubmit,
        errors,
        isSubmitting,
    }
}
