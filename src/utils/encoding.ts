export function u8(n: number): Buffer {
  const b = Buffer.alloc(1);
  b.writeUInt8(n);
  return b;
}

export function u32LE(n: number): Buffer {
  const b = Buffer.alloc(4);
  b.writeUInt32LE(n);
  return b;
}

export function u64LE(n: bigint): Buffer {
  const b = Buffer.alloc(8);
  b.writeBigUInt64LE(n);
  return b;
}

export function concat(parts: Buffer[]): Buffer {
  return Buffer.concat(parts);
}

export function fixedUtf8(s: string, maxBytes: number): Buffer {
  const buf = Buffer.from(s, "utf8");
  if (buf.length > maxBytes) throw new Error(`string too long: ${buf.length} > ${maxBytes}`);
  return Buffer.concat([buf, Buffer.alloc(maxBytes - buf.length)]);
}
