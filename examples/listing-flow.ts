import { ConnectionManager, CLUSTERS, PrismalisClient, programIdsFromStrings, listing } from "../src/index.js";
import { Keypair, PublicKey } from "@solana/web3.js";

const connection = ConnectionManager.forCluster(CLUSTERS.devnet);
const payer = Keypair.generate();

const client = new PrismalisClient({
  connection,
  programs: programIdsFromStrings({
    cluster: CLUSTERS.devnet,
    prismalisProgramId: "11111111111111111111111111111111"
  })
});

// Example only: instruction data must be provided explicitly.
const action = listing.createListing({
  client,
  payer: payer.publicKey,
  accounts: {
    listing: new PublicKey("11111111111111111111111111111111"),
    seller: payer.publicKey
  },
  data: Buffer.alloc(0),
  signers: { payer }
});

await action.simulate();
