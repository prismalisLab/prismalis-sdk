export type DecodedEvent<TName extends string = string, TData = unknown> = {
  name: TName;
  data: TData;
  slot?: number;
  signature?: string;
};

export type EventDecodeResult = {
  raw: Buffer;
  base64: string;
};

export type EventDecoderFn<TData = unknown> = (raw: Buffer) => TData;
