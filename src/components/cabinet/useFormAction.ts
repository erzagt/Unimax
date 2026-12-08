"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import { IDLE, type ActionState } from "@/lib/action-state";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

/**
 * Отправка формы в server action без автоматического сброса полей
 * (React сбрасывает форму после action — при ошибке ученик потерял бы текст).
 * resetOnOk — очистить форму после успешной отправки (форма «Добавить»).
 */
export function useFormAction(action: Action, { resetOnOk = false } = {}) {
  const [state, dispatch, pending] = useActionState(action, IDLE);
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (resetOnOk && state.status === "ok") ref.current?.reset();
  }, [state, resetOnOk]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter;
    const fd = new FormData(e.currentTarget, submitter instanceof HTMLButtonElement ? submitter : null);
    startTransition(() => dispatch(fd));
  }

  return { state, pending, errors: state.fieldErrors ?? {}, form: { ref, onSubmit } };
}
