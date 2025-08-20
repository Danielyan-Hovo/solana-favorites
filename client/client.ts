// client/client.ts

import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Favorites } from "../target/types/favorites";

// Main function to run our client script
async function main() {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  // The program is the compiled version of our Rust code.
  const program = anchor.workspace.Favorites as Program<Favorites>;

  // Get the wallet (user) that is running the script.
  const user = provider.wallet.publicKey;

  // Derive the PDA for the user's favorites account.
  // The seeds must match the ones used in the Rust program.
  const [favoritesPda] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("favorites"), user.toBuffer()],
    program.programId
  );

  // Our desired favorite number and color.
  const favoriteNumber = new anchor.BN(23);
  const favoriteColor = "purple";
  const favoriteHobbies = ["reading", "coding", "hiking"];


  // Call the `setFavorites` instruction on our program.
  try {
    console.log("Sending transaction to set favorites...");
    const tx = await program.methods
      .setFavorites(favoriteNumber, favoriteColor, favoriteHobbies)
      .accounts({
        user: user,
        favorites: favoritesPda,
      })
      .rpc();

    console.log("Transaction successful!");
    console.log(`Transaction signature: ${tx}`);
  } catch (error) {
    console.error("Transaction failed:", error);
    return;
  }

  // Fetch the data from the favorites account.
  try {
    console.log("\nFetching data from the favorites account...");
    const favoritesAccount = await program.account.favorites.fetch(favoritesPda);

    console.log("Successfully fetched account data:");
    console.log(`Favorite Number: ${favoritesAccount.number.toString()}`);
    console.log(`Favorite Color: ${favoritesAccount.color}`);
    console.log(`Favorite Hobbies: ${favoritesAccount.hobbies.join(", ")}`);

  } catch (error) {
    console.error("Failed to fetch account data:", error);
  }
}

// Run the main function and handle any errors.
main().then(
  () => console.log("\nScript finished successfully."),
  (err) => console.error(err)
); 