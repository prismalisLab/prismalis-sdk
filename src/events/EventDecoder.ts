import { PrismalisError } from "../errors/PrismalisError.js";
import { PRISMALIS_ERROR_CODES } from "../errors/codes.js";
import type { DecodedEvent, EventDecoderFn } from "./types.js";

export type RegisteredEvent<TName extends string = string> = {
  name: TName;
  discriminator: Buffer;
  decode: EventDecoderFn;
};

// Anchor emits base64 under "Program data: <base64>" log lines.
const PROGRAM_DATA_PREFIX = "Program data: ";

export class EventDecoder {
  private readonly events: RegisteredEvent[] = [];

  register<TName extends string>(evt: RegisteredEvent<TName>): void {
    this.events.push(evt);
  }

  decodeLogs(logs: string[]): DecodedEvent[] {
    const decoded: DecodedEvent[] = [];
    for (const line of logs) {
      if (!line.startsWith(PROGRAM_DATA_PREFIX)) continue;
      const b64 = line.slice(PROGRAM_DATA_PREFIX.length).trim();
      const raw = Buffer.from(b64, "base64");
      const hit = this.events.find((e) => raw.subarray(0, e.discriminator.length).equals(e.discriminator));
      if (!hit) continue;
      try {
        decoded.push({ name: hit.name, data: hit.decode(raw) });
      } catch (cause) {
        throw new PrismalisError(PRISMALIS_ERROR_CODES.ProgramError, `Failed to decode event ${hit.name}`, { cause });
      }
    }
    return decoded;
  }
}
