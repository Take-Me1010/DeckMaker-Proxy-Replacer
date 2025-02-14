export type Settings = {
    mappings: Mapping[],
}

export type Mapping = {
    readonly id?: number,
    /**original basename like `"card100219518_1.jpg"`*/
    readonly original: string,
    /**full url replaced with */
    readonly replaced: string,
}
