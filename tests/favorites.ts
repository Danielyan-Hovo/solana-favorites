// tests/favorites.ts

import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Favorites } from "../target/types/favorites";
import { assert } from "chai";

describe("favorites", () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Favorites as Program<Favorites>;
  const user = provider.wallet.publicKey;

  // Derive the PDA for the user's favorites account.
  const [favoritesPda] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("favorites"), user.toBuffer()],
    program.programId
  );

  it("Sets and retrieves the favorites", async () => {
    // Test data
    const testNumber = new anchor.BN(42);
    const testColor = "blue";
    const testHobbies = ["swimming", "gaming"];


    // Call the set_favorites instruction
    await program.methods
      .setFavorites(testNumber, testColor, testHobbies)
      .accounts({
        user: user,
        favorites: favoritesPda,
      })
      .rpc();

    // Fetch the account data
    const favoritesAccount = await program.account.favorites.fetch(favoritesPda);

    // Assert that the data was stored correctly
    assert.strictEqual(
      favoritesAccount.number.toString(),
      testNumber.toString(),
      "The favorite number should match."
    );
    assert.strictEqual(
      favoritesAccount.color,
      testColor,
      "The favorite color should match."
    );
    assert.deepEqual(
        favoritesAccount.hobbies,
        testHobbies,
        "The hobbies should match."
    );
  });
}); 