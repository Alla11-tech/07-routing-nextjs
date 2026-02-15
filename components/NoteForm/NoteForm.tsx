"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import css from "./NoteForm.module.css";
import type { NoteTag } from "@/types/note";
import { createNote } from "@/lib/api/notes";

interface NoteFormProps {
  onCancel: () => void;
}

interface FormValues {
  title: string;
  content?: string;
  tag: NoteTag;
}

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, "Must be at least 3 characters")
    .max(50, "Must be at most 50 characters")
    .required("Title is required"),
  content: Yup.string()
    .trim()
    .max(500, "Must be at most 500 characters")
    .notRequired(),
  tag: Yup.string().required("Tag is required"),
});

const initialValues: FormValues = {
  title: "",
  content: "",
  tag: "Todo",
};

export default function NoteForm({ onCancel }: NoteFormProps) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (payload: FormValues) =>
      createNote({
        title: payload.title.trim(),
        content: payload.content?.trim() || "",
        tag: payload.tag,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["notes"] });
      onCancel();
    },
  });

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => mutate(values)}
    >
      <Form className={css.form}>
        <label className={css.label}>
          Title
          <Field className={css.input} name="title" type="text" />
          <ErrorMessage className={css.error} name="title" component="span" />
        </label>

        <label className={css.label}>
          Content
          <Field className={css.textarea} name="content" as="textarea" />
          <ErrorMessage className={css.error} name="content" component="span" />
        </label>

        <label className={css.label}>
          Tag
          <Field className={css.select} name="tag" as="select">
            <option value="Todo">Todo</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Meeting">Meeting</option>
            <option value="Shopping">Shopping</option>
          </Field>
          <ErrorMessage className={css.error} name="tag" component="span" />
        </label>

        <div className={css.actions}>
          <button className={css.button} type="submit" disabled={isPending}>
            {isPending ? "Creating..." : "Create note"}
          </button>

          <button
            className={css.buttonSecondary}
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </Form>
    </Formik>
  );
}
