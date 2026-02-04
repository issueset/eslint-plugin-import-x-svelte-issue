import { onMount } from 'svelte'
import {
    readonly,
    writable,
    type Readable,
} from 'svelte/store'

export function f(r: Readable<number>) {
    return `${r} ${readonly} ${writable} ${onMount}`
}
