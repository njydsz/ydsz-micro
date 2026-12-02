/**
 * useFormValidation —— 表单校验全链路增强 composable。
 *
 * <p>在基础 vee-validate 之上提供：
 * <ul>
 *   <li>异步校验（远程唯一性检查等）</li>
 *   <li>跨字段联动校验（如确认密码、日期范围）</li>
 *   <li>校验时机配置（onInput/onBlur/onChange/onSubmit）</li>
 *   <li>防抖控制</li>
 * </ul>
 *
 * <p>典型用法：
 * <pre>
 * const { defineField, errors, validateFieldValue } = useFormValidation({
 *   initialValues: { username: '', password: '', confirmPassword: '' },
 *   validationSchema: z.object({
 *     username: z.string().min(3).max(20),
 *     password: z.string().min(8),
 *     confirmPassword: z.string(),
 *   }).refine((data) => data.password === data.confirmPassword, {
 *     message: '两次密码不一致',
 *     path: ['confirmPassword'],
 *   }),
 * });
 * </pre>
 *
 * @path comm/@core/ui-kit/form-ui/src/validation/use-form-validation.ts
 * @author ydsz-team
 * @since 26.09.17
 */
import type { GenericObject, InvalidSubmissionContext } from 'vee-validate';
import type { z } from 'zod';

import { unref } from 'vue';

import { useForm } from 'vee-validate';

import { toTypedSchema } from '@vee-validate/zod';

/** 校验触发时机 */
export type ValidationTrigger = 'input' | 'blur' | 'change' | 'submit';

/** 表单校验配置 */
export interface UseFormValidationOptions<TValues extends GenericObject> {
  /** 初始值 */
  initialValues?: TValues;
  /** 异步内联校验规则 */
  validationSchema?: z.ZodType<TValues>;
  /** 校验触发时机（全局默认），默认 'change' */
  validateTrigger?: ValidationTrigger;
  /** 是否在校验前自动先触发 validateOnMount，默认 false */
  isValidateOnMount?: boolean;
  /** 校验失败回调 */
  onInvalidSubmit?: (ctx: InvalidSubmissionContext<TValues>) => void;
  /** 提交成功回调 */
  onSubmit?: (values: TValues, ctx: { resetForm: () => void }) => void | Promise<void>;
  /** 防抖延迟（ms），用于异步校验默认 300 */
  debounceMs?: number;
  /**
   * 错误消息解析器（P1-7）：把 vee-validate/zod 的原始消息转换为展示文案。
   *
   * <p>典型用法：传入宿主 i18n 的 `t` 包装，把 schema 中的错误 key 映射为
   * 当前语种文案（满足 I18N-004：错误提示文案不硬编码）。缺省原样透传。
   */
  messageResolver?: (message: string, context: { name: string }) => string;
}

/** 错误消息解析上下文 */
export type FormValidationMessageContext = { name: string };

/**
 * 错误消息解析（纯函数）：空消息原样返回；配置了 resolver 时转换为展示文案。
 *
 * @param message vee-validate/zod 原始消息
 * @param context 字段上下文
 * @param resolver 转换函数（如宿主 i18n 的 t 包装）
 */
export function resolveFormErrorMessage(
  message: string | undefined,
  context: FormValidationMessageContext,
  resolver?: (message: string, context: FormValidationMessageContext) => string,
): string | undefined {
  if (!message) return message;
  return resolver ? resolver(message, context) : message;
}

/** 表单校验结果 */
export interface FormValidationHandle<TValues extends GenericObject> {
  /** 按名注册字段 */
  defineField: (name: keyof TValues, options?: FieldOptions) => FieldBindHandle;
  /** 错误记录 */
  errors: Record<string, string | undefined>;
  /** 表单提交（自动触发校验） */
  handleSubmit: (onValid: (values: TValues) => void) => () => void;
  /** 程序化触发指定字段校验 */
  triggerFieldValidation: (name: keyof TValues) => Promise<boolean>;
  /** 重置表单 */
  resetForm: (values?: Partial<TValues>) => void;
  /** 设置字段错误（异步校验失败时手动设置） */
  setFieldError: (name: keyof TValues, message: string) => void;
}

/** 单个字段配置 */
export interface FieldOptions {
  /** 字段级校验时机（覆盖全局） */
  validateTrigger?: ValidationTrigger;
  /** 字段级防抖 */
  debounceMs?: number;
}

/** 字段绑定结果 */
export interface FieldBindHandle {
  /** v-model 值 */
  value: unknown;
  /** 错误信息 */
  errorMessage: string | undefined;
}

/**
 * useFormValidation：表单校验全链路增强。
 *
 * @param options —— 配置项
 * @return 表单校验结果
 */
export function useFormValidation<TValues extends GenericObject>(
  options: UseFormValidationOptions<TValues>,
): FormValidationHandle<TValues> {
  const {
    initialValues,
    validationSchema,
    validateTrigger = 'change',
    onInvalidSubmit,
    onSubmit,
    debounceMs = 300,
    isValidateOnMount = false,
    messageResolver,
  } = options;

  const schema = validationSchema ? toTypedSchema(validationSchema) : undefined;

  const { defineField, errors, handleSubmit, resetForm, validateField, setFieldError } =
    useForm<TValues>({
      initialValues: (initialValues ?? {}) as TValues,
      validationSchema: schema,
      validateOnMount: isValidateOnMount,
    });

  /** 按名注册字段 */
  function getFieldOptions(name: keyof TValues, fieldOptions?: FieldOptions) {
    return {
      name: name as string,
      debounce: fieldOptions?.debounceMs ?? debounceMs,
      validateOnBlur: (fieldOptions?.validateTrigger ?? validateTrigger) === 'blur',
      validateOnChange: (fieldOptions?.validateTrigger ?? validateTrigger) === 'change',
      validateOnInput: (fieldOptions?.validateTrigger ?? validateTrigger) === 'input',
      validateOnModelUpdate: true,
    };
  }

  /** 程序化触发字段校验 */
  async function triggerFieldValidation(name: keyof TValues): Promise<boolean> {
    const { valid } = await validateField(name as string);
    return valid;
  }

  /** 包装 handleSubmit 自动调用 onSubmit + onInvalidSubmit */
  const wrappedHandleSubmit = (onValid: (values: TValues) => void) => {
    return handleSubmit(
      onValid,
      onInvalidSubmit
        ? (ctx) => {
            onInvalidSubmit(ctx as InvalidSubmissionContext<TValues>);
          }
        : undefined,
    );
  };

  return {
    defineField: (name, fieldOptions) => {
      const bound = defineField(name as string, getFieldOptions(name, fieldOptions)) as FieldBindHandle;
      // P1-7：vee-validate 的 defineField 返回 value/errorMessage 均为 ref；
      // 无论是否配置 resolver，都统一解包，保证 FieldBindHandle 对外是字符串/未知值语义。
      const currentName = name as string;
      return {
        get value() {
          return bound.value;
        },
        get errorMessage() {
          const raw = unref(bound.errorMessage as unknown) as string | undefined;
          return resolveFormErrorMessage(raw, { name: currentName }, messageResolver);
        },
      } as FieldBindHandle;
    },
    errors,
    handleSubmit: onSubmit
      ? (onValid) =>
          wrappedHandleSubmit((values) => {
            onValid(values);
            onSubmit(values, { resetForm });
          })
      : wrappedHandleSubmit,
    resetForm,
    setFieldError: (name, message) => {
      setFieldError(name as string, message);
    },
    triggerFieldValidation,
  };
}
