import { ConnectionManager, CLUSTERS, PrismalisClient, programIdsFromStrings, escrow } from "../src/index.js";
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

const action = escrow.openEscrow({
  client,
  payer: payer.publicKey,
  accounts: {
    escrow: new PublicKey("11111111111111111111111111111111"),
    opener: payer.publicKey
  },
  data: Buffer.alloc(0),
  signers: { payer }
});

await action.simulate();
