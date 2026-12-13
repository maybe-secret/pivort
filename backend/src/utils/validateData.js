import { ValidationError } from "../errors";

export const validateData = (schema, data) => {
    const result = schema.safeParse(data);

    if (!result.success) {
        const errors = result.error.issues.map((issue) => ({
            field: issue.path.join(".") || "unknow",
            message: issue.message,
            code: issue.code,
        }));

        throw new ValidationError(errors[0]?.message ?? "Validtion failed", errors);
    }

    return result.data;
}