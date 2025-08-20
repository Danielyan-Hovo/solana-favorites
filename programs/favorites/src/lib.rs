// programs/favorites/src/lib.rs

// This line imports the prelude from the Anchor framework, which gives us access
// to common Solana and Anchor functionalities.
use anchor_lang::prelude::*;


// This declares the unique on-chain address (ID) for our program.
// When we deploy the program, the Anchor CLI will automatically fill this in.
declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

// The #[program] attribute marks the following module as the entry point
// for our Solana program, defining its instructions.
#[program]
pub mod favorites {
    use super::*;

    // This is an "instruction" function that clients can call. It's responsible
    // for setting or updating a user's favorite number and color.
    pub fn set_favorites(
        ctx: Context<SetFavorites>,
        number: u64,
        color: String,
        hobbies: Vec<String>,
    ) -> Result<()> {
        // We can use the msg! macro to log messages to the program logs,
        // which is useful for debugging.
        let user_public_key = ctx.accounts.user.key();
        msg!("Greetings from {}", user_public_key);
        msg!("Setting favorites: number={}, color={}, hobbies={:?}", number, color, hobbies);


        // Here, we are accessing the 'favorites' account from the context and
        // modifying its data. The `set_inner` method serializes the `Favorites`
        // struct and stores it in the account's data field.
        ctx.accounts.favorites.set_inner(Favorites {
            number,
            color,
            hobbies,
            bump: ctx.bumps.favorites, // Store the bump seed for future reference
        });

        // All instruction handlers in Anchor must return a Result.
        // Ok(()) signifies that the instruction executed successfully.
        Ok(())
    }
}

// The #[derive(Accounts)] macro defines the accounts required by an instruction.
// This struct specifies all the accounts that the `set_favorites` instruction needs.
#[derive(Accounts)]
pub struct SetFavorites<'info> {
    // The `#[account(mut)]` attribute marks the `user` account as mutable because
    // the user will pay the transaction fees, which modifies their account balance.
    // The `Signer` constraint ensures that the transaction is signed by this user's keypair.
    #[account(mut)]
    pub user: Signer<'info>,

    // This defines the 'favorites' account. This is a Program Derived Address (PDA).
    // `init_if_needed`: This will create the account if it doesn't exist yet.
    // `payer = user`: Specifies that the `user` will pay for the account's creation.
    // `space`: Defines the amount of storage to allocate for this account on the blockchain.
    //    - 8 bytes are for the Anchor discriminator (a unique identifier for the account type).
    //    - We then add the space required by our `Favorites` struct.
    // `seeds`: These are the inputs used to derive the PDA's address. This ensures
    //    that each user gets their own unique 'favorites' account.
    // `bump`: This is a single byte nonce that ensures we find a valid PDA address.
    #[account(
        init,
        payer = user,
        space = 8 + std::mem::size_of::<Favorites>() + 32 + 4 + 5 * (32 + 4),
        seeds = [b"favorites", user.key().as_ref()],
        bump
    )]
    pub favorites: Account<'info, Favorites>,

    // The `SystemProgram` is a native Solana program required for creating new accounts.
    pub system_program: Program<'info, System>,
}

// The #[account] attribute marks this struct as a data structure that can be
// stored in a Solana account.
#[account]
pub struct Favorites {
    pub number: u64,
    pub color: String,
    pub hobbies: Vec<String>,
    pub bump: u8,
} 