import React, { type SubmitEventHandler } from "react";
import { useBlocker } from "@tanstack/react-router";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  type BoxProps,
} from "@mui/material";
import useConfirm from "@/hooks/useConfirm";
import FileUploadField from "@/components/fields/FileUploadField";
import ExternalLinkField from "@/components/fields/ExternalLinkField";
import { projectCategorySchema } from "@/schemas/projects";

type ProjectFormValues = z.infer<typeof projectFormSchema>;

const projectFormSchema = z.object({
  category: projectCategorySchema,
  title: z.string().trim().min(1),
  subtitle: z.string(),
  description: z.string(),
  link: z.url().nullable(),
  priority: z.number().min(0).max(10),
  media: z.custom<File>((value) => value instanceof File).nullable(),
  thumbnail: z.custom<File>((value) => value instanceof File).nullable(),
});

const DEFAULT_VALUES: ProjectFormValues = {
  category: "art",
  title: "",
  subtitle: "",
  description: "",
  link: null,
  priority: 0,
  media: null,
  thumbnail: null,
};

export interface ProjectFormProps extends Omit<
  BoxProps<"form">,
  "component" | "onSubmit" | "onReset"
> {
  defaultValues?: ProjectFormValues;
  onSubmit: (values: ProjectFormValues) => Promise<void>;
  onCancel?: VoidFunction;
}

const ProjectForm: React.FC<ProjectFormProps> = ({
  defaultValues,
  onSubmit,
  onCancel,
  ...props
}) => {
  /** Values */

  const confirm = useConfirm();
  const form = useForm({
    defaultValues: {
      ...DEFAULT_VALUES,
      ...defaultValues,
    } satisfies ProjectFormValues,
    validators: { onSubmit: projectFormSchema },
    onSubmit: async ({ value }) => {
      await onSubmit(value);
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

  /** Effects */

  useBlocker({
    enableBeforeUnload: form.state.isDirty && !form.state.isDefaultValue,
    shouldBlockFn: () =>
      form.state.isDirty && !form.state.isDefaultValue
        ? confirm({
            title: "Unsaved Changes",
            description: "Changes will be lost. Are you sure you want to exit?",
            confirmButton: { children: "Exit", color: "error" },
            cancelButton: { color: "primary" },
          }).then((confirmed) => !confirmed)
        : false,
  });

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
              <form.Field name="category">
                {(field) => (
                  <FormControl>
                    <FormLabel component="div" id={`${field.name}-label`}>
                      Category
                    </FormLabel>
                    <RadioGroup
                      name={field.name}
                      value={field.state.value}
                      row
                      aria-labelledby={`${field.name}-label`}
                      onChange={(_, value) =>
                        field.handleChange(projectCategorySchema.parse(value))
                      }
                    >
                      {projectCategorySchema.options.map((category) => (
                        <FormControlLabel
                          key={category}
                          value={category}
                          disabled={disabled}
                          control={<Radio size="small" />}
                          label={category}
                        />
                      ))}
                    </RadioGroup>
                  </FormControl>
                )}
              </form.Field>

              <form.Field
                name="title"
                children={({ state, handleBlur, handleChange }) => (
                  <TextField
                    label="Title"
                    placeholder="Project Title"
                    value={state.value}
                    disabled={disabled}
                    error={!state.meta.isValid}
                    helperText={state.meta.errors[0]?.message}
                    onChange={(e) => handleChange(e.target.value)}
                    onBlur={handleBlur}
                  />
                )}
              />

              <form.Field
                name="subtitle"
                children={({ state, handleBlur, handleChange }) => (
                  <TextField
                    label="Subtitle"
                    placeholder="Project Subtitle"
                    value={state.value}
                    disabled={disabled}
                    error={state.meta.isTouched && !state.meta.isValid}
                    helperText={state.meta.errors[0]?.message}
                    onChange={(e) => handleChange(e.target.value)}
                    onBlur={handleBlur}
                  />
                )}
              />

              <form.Field
                name="description"
                children={(field) => (
                  <TextField
                    label="Description"
                    placeholder="Project Description"
                    multiline
                    rows={3}
                    value={field.state.value}
                    disabled={disabled}
                    error={!field.state.meta.isValid}
                    helperText={field.state.meta.errors[0]?.message}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                )}
              />

              <form.Field name="link">
                {(field) => (
                  <ExternalLinkField
                    label="Link"
                    value={field.state.value || ""}
                    disabled={disabled}
                    error={!field.state.meta.isValid}
                    helperText={field.state.meta.errors[0]?.message}
                    onChange={(e) => field.handleChange(e.target.value || null)}
                    onBlur={field.handleBlur}
                  />
                )}
              </form.Field>

              <form.Field name="media">
                {(field) => (
                  <FileUploadField
                    label="Media"
                    disabled={disabled}
                    value={field.state.value}
                    onChange={field.handleChange}
                  />
                )}
              </form.Field>

              <form.Field name="thumbnail">
                {(field) => (
                  <FileUploadField
                    label="Thumbnail"
                    disabled={disabled}
                    value={field.state.value}
                    onChange={field.handleChange}
                  />
                )}
              </form.Field>

              <Divider />

              <form.Field name="priority">
                {({ name, state, handleBlur, handleChange }) => (
                  <FormControl component="fieldset">
                    <FormLabel
                      component="legend"
                      id={`${name}-label`}
                      children="Priority"
                    />
                    <RadioGroup
                      row
                      value={state.value}
                      aria-labelledby={`${name}-label`}
                      onChange={(_, value) => handleChange(+value)}
                      onBlur={handleBlur}
                      children={Array.from({ length: 4 }).map((_, index) => (
                        <FormControlLabel
                          key={index}
                          value={index}
                          control={<Radio />}
                          label={index}
                        />
                      ))}
                    />
                  </FormControl>
                )}
              </form.Field>
            </Stack>
          )}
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
                Submit
              </Button>
            )}
          </form.Subscribe>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ProjectForm;
