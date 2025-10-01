import * as Dotenv from "@std/dotenv";
import * as Result from "@zerm/result";

export let paths: string[] = [];
export let required: string[] = [];
export let disallowed: string[] = [];

export let initialized = false;

export function init(options: init.Options = init.Options.def): Result.Result<null, null> {
    initialized = true;

    for (const path of paths) Dotenv.loadSync({ envPath: path, export: true });

    if (options.validate) return validate();
    return Result.success();
}

export namespace init {
    export type Options = {
        validate: boolean;
    };

    export namespace Options {
        export const def: Options = {
            validate: true,
        };
    }

    export function once(options: Options = Options.def): Result.Result<null, null> {
        if (initialized) return Result.success();
        else return init(options);
    }
}

export function validate(): Result.Result<null, null> {
    for (const k of required) if (!Deno.env.has(k)) return Result.failure();
    for (const k of disallowed) if (Deno.env.has(k)) return Result.failure();
    return Result.success();
}

export function reset(): void {
    initialized = false;
    paths = [];
    required = [];
    disallowed = [];
}
