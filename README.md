# Solana Favorites Program

A Solana program built with the Anchor framework that allows users to store their favorite number, color, and hobbies on-chain.

## Project Structure

```
favorites/
├── programs/
│   └── favorites/
│       ├── src/
│       │   └── lib.rs          # Main program code
│       └── Cargo.toml          # Program dependencies
├── client/
│   └── client.ts               # Client interaction script
├── tests/
│   └── favorites.ts            # Program tests
├── target/
│   └── types/
│       └── favorites.ts        # TypeScript type definitions
├── Anchor.toml                 # Anchor configuration
├── package.json                # Node.js dependencies
└── tsconfig.json               # TypeScript configuration
```

## Features

- **Set Favorites**: Store a favorite number, color, and list of hobbies
- **Program Derived Addresses (PDAs)**: Each user gets their own unique account
- **Account Initialization**: Automatically creates accounts when needed
- **Data Retrieval**: Fetch stored favorites from the blockchain

## Program Overview

The program consists of:
- A `set_favorites` instruction that takes a number, color, and hobbies
- A `Favorites` account structure that stores the user's data
- PDA derivation using seeds `["favorites", user.key()]`

## Core Concepts Demonstrated

- **Accounts**: Data storage on Solana blockchain
- **Program Derived Addresses (PDAs)**: Deterministic addresses without private keys  
- **Account Space Calculation**: Proper allocation for on-chain data storage
- **Anchor Framework**: Simplified Solana development with macros and abstractions

## Getting Started

### Prerequisites
- Rust and Cargo installed
- Node.js and npm installed
- Solana CLI tools (optional for advanced features)

### Building the Program
```bash
cargo build
```

### Installing Dependencies
```bash
npm install
```

### Running Client
```bash
npx ts-node client/client.ts
```

### Running Tests
```bash
npx ts-mocha tests/favorites.ts
```

## Code Structure

### Rust Program (`programs/favorites/src/lib.rs`)
- Uses Anchor framework macros for simplified development
- Implements `set_favorites` instruction 
- Defines `SetFavorites` accounts context
- Stores data in `Favorites` account structure

### TypeScript Client (`client/client.ts`)
- Demonstrates how to interact with the program
- Shows PDA derivation on client side
- Calls program instructions and fetches account data

### Tests (`tests/favorites.ts`)
- Unit tests for program functionality
- Uses Mocha testing framework
- Validates data storage and retrieval

This project serves as an educational example for learning Solana program development with Anchor. 