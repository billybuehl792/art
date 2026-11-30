import React, { type SubmitEventHandler } from "react";
import { z } from "zod";
import { useForm } from "@tanstack/react-form";
import {
  Box,
  Button,
  FormHelperText,
  Stack,
  TextField,
  type BoxProps,
} from "@mui/material";
import { isAxiosError } from "axios";

type LoginFormValues = z.infer<typeof loginFormSchema>;

const loginFormSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

const DEFAULT_VALUES: LoginFormValues = {
  username: "",
  password: "",
};

export interface LoginFormProps extends Omit<
  BoxProps<"form">,
  "component" | "onSubmit" | "onReset"
> {
  onSubmit: (values: LoginFormValues) => Promise<void>;
  onCancel?: VoidFunction;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  onCancel,
  ...props
}) => {
  /** Values */

  const form = useForm({
    defaultValues: DEFAULT_VALUES,
    validators: { onSubmit: loginFormSchema },
    onSubmit: async ({ value, formApi }) => {
      try {
        await onSubmit(value);
      } catch (error) {
        const message = isAxiosError(error) ? error.message : "Could not login";
        formApi.setFieldMeta("password", (prev) => ({
          ...prev,
          errorMap: {
            ...prev?.errorMap,
            onSubmit: { message },
          },
        }));
      }
    },
  });

  /** Callbacks */

  const handleOnSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    event.stopPropagation();
    void form.handleSubmit();
  };

  const handleOnReset: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    event.stopPropagation();
    void form.reset();
  };

  return (
    <Box
      component="form"
      noValidate
      autoComplete="off"
      {...props}
      onSubmit={handleOnSubmit}
      onReset={handleOnReset}
    >
      <Stack spacing={2}>
        <form.Subscribe
          selector={(state) => ({ disabled: state.isSubmitting })}
        >
          {({ disabled }) => (
            <Stack spacing={2}>
              <form.Field
                name="username"
                children={({ state, handleBlur, handleChange }) => (
                  <TextField
                    label="Username"
                    value={state.value}
                    disabled={disabled}
                    error={!state.meta.isValid}
                    helperText={state.meta.errors
                      .map((e) => e?.message)
                      .join(", ")}
                    onChange={(e) => handleChange(e.target.value)}
                    onBlur={handleBlur}
                  />
                )}
              />
              <form.Field
                name="password"
                children={({ state, handleBlur, handleChange }) => (
                  <TextField
                    label="Password"
                    type="password"
                    value={state.value}
                    disabled={disabled}
                    error={!state.meta.isValid}
                    helperText={state.meta.errors
                      .map((e) => e?.message)
                      .join(", ")}
                    onChange={(e) => handleChange(e.target.value)}
                    onBlur={handleBlur}
                  />
                )}
              />
            </Stack>
          )}
        </form.Subscribe>

        <form.Subscribe selector={(state) => state.errorMap}>
          {(errorMap) =>
            !!errorMap.onSubmit?.form && (
              <FormHelperText error>
                {String(errorMap.onSubmit.form)}
              </FormHelperText>
            )
          }
        </form.Subscribe>

        <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
          {!!onCancel && (
            <Button color="error" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <form.Subscribe
            selector={(state) => ({
              canSubmit: state.canSubmit,
              isSubmitting: state.isSubmitting,
            })}
          >
            {({ canSubmit, isSubmitting }) => (
              <Button
                type="submit"
                variant="contained"
                loading={isSubmitting}
                disabled={!canSubmit}
              >
                Login
              </Button>
            )}
          </form.Subscribe>
        </Stack>
      </Stack>
    </Box>
  );
};

export default LoginForm;
