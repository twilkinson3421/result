# Result

A simple result type for TypeScript.

## Usage

```ts
import * as Result from "...";

function div(a: number, b: number): Result.Either<number, { cause: div.Error }> {
    if (b === 0) return Result.failure({ cause: div.Error.DivisionByZero });
    return Result.success(a / b);
}

namespace div
{
    export enum Error
    {
        DivisionByZero = "Division by zero",
    }
}

const result = div(10, 2);

console.log(Result.inspect(result)); // 5

// or...

if (result.ok) console.debug(result.value);

const result2 = div(10, 0);

console.log(Result.inspect(result2)); // { cause: "Division by zero" }

// or...

if (!result2.ok) console.error(result2.error.cause);
```
