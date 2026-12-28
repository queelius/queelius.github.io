---
title: "algebraic-cipher-types"
url: "https://metafunctor.com/projects/algebraic-cipher-types/"
section: "projects"
date: "2026-01-25"
description: "Functorial framework for secure computation through homomorphic operations on encrypted algebraic structures"
---

active
library

# algebraic-cipher-types

Functorial framework for secure computation through homomorphic operations on encrypted algebraic structures

Started 2026
Python

## Resources & Distribution

### Source Code

[GitHub Repository](https://github.com/queelius/algebraic-cipher-types)

### Package Registries

# Algebraic Cipher Types

A Python library for algebraic cipher types with homomorphic properties, providing a type-safe framework for secure computation through homomorphic operations on encrypted algebraic structures.

## Overview

This library implements the cipher functor that lifts a monoid (S, *) to an encrypted monoid c_A(S, *) where:

- **S** is the underlying algebraic structure (e.g., integers under addition)

- **A** is the encoding set

- The **homomorphic property** preserves: `decrypt(op(encrypt(a), encrypt(b))) = op(a, b)`

## Features

- **Type-safe encryption**: Strongly typed cipher types for booleans, integers, pairs, tuples, and optional values

- **Homomorphic operations**: Operations on encrypted values without decryption

- **Algebraic laws preserved**: Ring laws for integers, Boolean algebra laws for booleans

- **Functor and Monad support**: `fmap` and `bind` operations for composition

- **Cipher functions**: Two-stage algorithm for homomorphic function evaluation

## Installation

```bash
cd algebraic_cipher
pip install -e .
```

For development:

```bash
pip install -e ".[dev]"
```

## Quick Start

```python
from algebraic_cipher import SecretKey, CipherBool, CipherInteger

# Create a secret key
key = SecretKey("my-secure-key")

# Boolean operations
a = CipherBool.encrypt(True, key)
b = CipherBool.encrypt(False, key)
result = a & b  # Homomorphic AND
print(result.decrypt(key))  # False

# Integer operations
x = CipherInteger.encrypt(42, key)
y = CipherInteger.encrypt(17, key)
sum_result = x + y  # Homomorphic addition
print(sum_result.decrypt(key))  # 59
```

## Supported Types

| Type | Operations |
| --- | --- |
| `CipherBool` | AND, OR, NOT, XOR |
| `CipherInteger` | +, -, *, //, %, comparisons |
| `CipherPair[A,B]` | first, second, swap, bimap |
| `CipherTuple` | get, map, map_at |
| `CipherOptional[T]` | fmap, bind, is_some, is_none |
| `CipherEither[L,R]` | map_left, map_right, bimap |

## Cipher Functions

For evaluating arbitrary functions on encrypted values:

```python
from algebraic_cipher import CipherFunction, Domain

# Create a cipher function
square = CipherFunction.from_function(
    lambda x: x * x,
    Domain.from_range(0, 100)
)

# Apply to encrypted value
encrypted_5 = CipherInteger.encrypt(5, key)
result = square.apply(encrypted_5, key)
print(result.decrypt(key))  # 25
```

## Mathematical Properties

The library preserves fundamental algebraic laws:

**Boolean Algebra**:

- De Morgan’s Laws: `~(a & b) == ~a | ~b`

- Distributivity: `a & (b | c) == (a & b) | (a & c)`

**Integer Ring**:

- Additive identity: `a + 0 == a`

- Multiplicative identity: `a * 1 == a`

- Distributivity: `a * (b + c) == a*b + a*c`

**Functor Laws** (for CipherOptional):

- Identity: `fmap(id) == id`

- Composition: `fmap(g . f) == fmap(g) . fmap(f)`

**Monad Laws** (for CipherOptional):

- Left identity: `pure(a).bind(f) == f(a)`

- Right identity: `m.bind(pure) == m`

- Associativity: `m.bind(f).bind(g) == m.bind(lambda x: f(x).bind(g))`

## Project Structure

```fallback
algebraic_cipher_types/
├── algebraic_cipher/           # Python package
│   ├── pyproject.toml
│   ├── src/algebraic_cipher/
│   │   ├── core/               # Key, config, protocols
│   │   ├── types/              # Boolean, integer, product, sum types
│   │   └── functions/          # Cipher functions and combinators
│   └── tests/                  # Test suite
├── docs/                       # Documentation
│   ├── algebraic_cipher_types.pdf  # Mathematical paper
│   ├── mathematical_concepts.md
│   └── TDD_IMPLEMENTATION_GUIDE.md
└── paper/                      # LaTeX source for paper
```

## Running Tests

```bash
cd algebraic_cipher

# Run all tests
pytest tests/ -v

# Run with coverage
pytest tests/ --cov=algebraic_cipher --cov-report=term-missing

# Run property-based tests
pytest tests/test_properties/ -v
```

## Type Checking

```bash
cd algebraic_cipher
mypy src/algebraic_cipher/
```

## Documentation

- [Mathematical Paper](https://github.com/queelius/algebraic-cipher-types/blob/master/docs/algebraic_cipher_types.pdf) - Theoretical foundation

- [Mathematical Concepts](https://github.com/queelius/algebraic-cipher-types/blob/master/docs/mathematical_concepts.md) - Key concepts explained

- [TDD Implementation Guide](https://github.com/queelius/algebraic-cipher-types/blob/master/docs/TDD_IMPLEMENTATION_GUIDE.md) - Development methodology

## License

MIT License

## Related Work

This project is part of a research ecosystem on oblivious computing and encrypted search systems.
