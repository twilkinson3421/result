/** Represents a successful result. */
export type Success<Value = unknown> = Value extends never ? never : { ok: true; value: Value };

/** Represents a failed result. */
export type Failure<Error = unknown> = Error extends never ? never : { ok: false; error: Error };

/** Represents either a successful result or a failed result. */
export type Either<Value = unknown, Error = Value> = Success<Value> | Failure<Error>;
