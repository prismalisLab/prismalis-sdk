import { ConnectionManager, CLUSTERS, PrismalisClient, programIdsFromStrings } from "../src/index.js";
import { Keypair, PublicKey } from "@solana/web3.js";
import { castVote } from "../src/governance/voting.js";

const connection = ConnectionManager.forCluster(CLUSTERS.devnet);
const payer = Keypair.generate();

const client = new PrismalisClient({
  connection,
  programs: programIdsFromStrings({
    cluster: CLUSTERS.devnet,
    prismalisProgramId: "11111111111111111111111111111111",
    governanceProgramId: "11111111111111111111111111111111"
  })
});

const action = castVote({
  client,
  payer: payer.publicKey,
  accounts: {
    governance: new PublicKey("11111111111111111111111111111111"),
    voter: payer.publicKey
  },
  data: Buffer.alloc(0),
  signers: { payer }
});

await action.simulate();
