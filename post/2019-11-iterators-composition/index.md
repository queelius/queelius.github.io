---
title: "How Iterators Give You N+M Instead of NxM"
url: "https://metafunctor.com/post/2019-11-iterators-composition/"
section: "post"
date: "2019-11-15"
description: "Iterators reduce the NxM algorithm-container problem to N+M by interposing an abstraction layer, following Stepanov's generic programming approach."
tags:
  - "c++"
  - "generic-programming"
  - "stepanov"
  - "iterators"
  - "sicp"
---

# How Iterators Give You N+M Instead of NxM

November 15, 2019
Alex Towell
3 min read
Updated:
February 24, 2026
[c++](https://metafunctor.com/tags/c++/)
[generic-programming](https://metafunctor.com/tags/generic-programming/)
[stepanov](https://metafunctor.com/tags/stepanov/)
[iterators](https://metafunctor.com/tags/iterators/)
[sicp](https://metafunctor.com/tags/sicp/)

The problem is combinatorial. You have N algorithms (sort, search, find, copy) and M containers (array, list, tree, hash table). The naive approach: implement each algorithm for each container. That is NxM implementations.

The insight is to **interpose an abstraction layer**.

## The Iterator Abstraction

Instead of algorithms knowing about containers directly, we define *iterator categories*, capabilities that algorithms require and containers provide:

**Input**: Single-pass read. You can advance (`++`) and dereference (`*`), but once you move forward, you cannot go back. Stream-like.

**Forward**: Multi-pass. You can iterate multiple times; `begin()` always gives the same starting point.

**Bidirectional**: Can go backward (`--`). Enables algorithms like reverse iteration.

**Random-access**: Can jump anywhere (`+n`, `[]`). Enables binary search, sorting.

This is a hierarchy of requirements. Each level adds capabilities and enables more algorithms. An algorithm declares the weakest category it needs, and any container providing at least that category works.

## A True Input Iterator

The input iterator category exists for a reason. Here is a working example that reads entropy from `/dev/urandom`:

```cpp
#include <fstream>
#include <iterator>
#include <cstdint>

struct entropy_iterator {
    using iterator_category = std::input_iterator_tag;
    using value_type        = uint8_t;
    using difference_type   = std::ptrdiff_t;
    using pointer           = const uint8_t*;
    using reference         = uint8_t;  // returns by value, not reference

    std::ifstream* source = nullptr;
    uint8_t byte = 0;

    entropy_iterator() = default;  // sentinel (end iterator)

    explicit entropy_iterator(std::ifstream& s) : source(&s) {
        ++(*this);  // prime the first byte
    }

    uint8_t operator*() const { return byte; }

    entropy_iterator& operator++() {
        if (source && source->good()) {
            source->read(reinterpret_cast<char*>(&byte), 1);
            if (!source->good()) source = nullptr;
        }
        return *this;
    }

    entropy_iterator operator++(int) {
        auto tmp = *this;
        ++(*this);
        return tmp;
    }

    bool operator==(const entropy_iterator& other) const {
        return source == other.source;
    }
};
```

Use it like any input iterator:

```cpp
int main() {
    std::ifstream urandom("/dev/urandom", std::ios::binary);
    entropy_iterator it(urandom);

    // generate 16 random bytes
    std::vector<uint8_t> key(16);
    std::copy_n(it, 16, key.begin());

    // or use in algorithms
    int sum = 0;
    for (int i = 0; i < 1000; ++i, ++it) {
        sum += *it;
    }
    // sum ≈ 127500 (mean of uniform [0,255] × 1000)
}
```

Each `++` consumes a fresh entropy byte from the kernel. You literally cannot iterate twice over the same sequence. This is why the input iterator category exists: some sources are inherently single-pass. Claiming forward iterator capabilities would be a lie.

The same pattern applies to network streams, sensor readings, and any source where data is consumed by reading it.

## The Payoff

Now `binary_search` does not need to know about vectors, deques, or sorted arrays. It only needs random-access iterators. The algorithm expresses its requirements; the container provides capabilities. They compose through the iterator abstraction.

N algorithms + M containers = N+M implementations.

## Why This Matters

This is Abelson and Sussman’s *abstraction barrier* from SICP, applied to C++. The iterator concept creates a clean separation: algorithms above, containers below, a stable interface between.

Stepanov understood that generic programming is not about making things work with any type. It is about identifying the **minimal requirements** for each algorithm and expressing them precisely. The iterator hierarchy is that precision.

Every time you write `std::sort(v.begin(), v.end())`, you are benefiting from this N+M composition. The alternative was N*M, and nobody was going to write all of that.
