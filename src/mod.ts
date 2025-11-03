import type * as Base from "./base.ts";

export type * from "./base.ts";

/** Helpers for isolating the success and failure cases of a result. */
export namespace Case
{
    /** Extracts the success case of a result. */
    export type Success<Result> = Result extends Base.Success<infer Value> ? Base.Success<Value> : never;
    /** Extracts the failure case of a result. */
    export type Failure<Result> = Result extends Base.Failure<infer Error> ? Base.Failure<Error> : never;
}

/** Represents a result determined by a boolean test. */
export type From<Test extends boolean, Value = unknown, Error = Value> = Test extends true ? Base.Success<Value>
    : Base.Failure<Error>;

/** Inspect the data property of a result. */
export type Inspect<T> = Case.Success<T>["value"] | Case.Failure<T>["error"];

/** Invert a result. */
export type Invert<T> = Base.Success<Inspect<Case.Failure<T>>> | Base.Failure<Inspect<Case.Success<T>>>;

/** Unwrap a result. */
export type Unwrap<T, Else> = T extends Base.Success<infer Value> ? Base.Success<Value> : Else;

/** Create a successful result. */
export function success<const Value>(value: Value): Base.Success<Value> {
    return { ok: true, value } as Base.Success<Value>;
}

/** Create a failed result. */
export function failure<const Error>(error: Error): Base.Failure<Error> {
    return { ok: false, error } as Base.Failure<Error>;
}

/** Create a result determined by a boolean test. */
export function from<const Test extends boolean, const Data>(test: Test, data: Data): From<Test, Data> {
    return from.orelse(test, data, data);
}

export namespace from
{
    /** Create a result determined by a boolean test. Specify asymmetrical data. */
    export function orelse<const Test extends boolean, const Value, const Error>(test: Test, value: Value,
        error: Error): From<Test, Value, Error> {
        return (test ? success(value) : failure(error)) as From<Test, Value, Error>;
    }
}

/** Inspect the data property of a result. */
export function inspect<const Value = never, const Error = never>(
    result: Base.Either<Value, Error>,
): Inspect<typeof result> {
    return result.ok ? result.value : result.error;
}

/** Invert a result. */
export function invert<const Value = never, const Error = never>(
    result: Base.Either<Value, Error>,
): Invert<typeof result> {
    return result.ok ? failure(result.value) : success(result.error);
}
