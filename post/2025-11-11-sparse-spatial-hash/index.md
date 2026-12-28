---
title: "Sparse Spatial Hash Grids: Efficient N-Dimensional Spatial Indexing"
url: "https://metafunctor.com/post/2025-11-11-sparse-spatial-hash/"
section: "post"
date: "2025-11-11"
description: "A C++20 sparse spatial hash grid for N-dimensional spatial indexing with O(1) insertions, O(k) neighbor queries, and memory that grows with the number of occupied cells."
tags:
  - "spatial-indexing"
  - "hash-grid"
  - "cpp20"
  - "performance"
  - "game-development"
  - "scientific-computing"
  - "collision-detection"
  - "neighbor-search"
  - "n-body-simulation"
---

# Sparse Spatial Hash Grids: Efficient N-Dimensional Spatial Indexing

November 11, 2025
Alex Towell
7 min read
Updated: December 24, 2026
[spatial-indexing](https://metafunctor.com/tags/spatial-indexing/)
[hash-grid](https://metafunctor.com/tags/hash-grid/)
[cpp20](https://metafunctor.com/tags/cpp20/)
[performance](https://metafunctor.com/tags/performance/)
[game-development](https://metafunctor.com/tags/game-development/)
[scientific-computing](https://metafunctor.com/tags/scientific-computing/)
[collision-detection](https://metafunctor.com/tags/collision-detection/)
[neighbor-search](https://metafunctor.com/tags/neighbor-search/)
[n-body-simulation](https://metafunctor.com/tags/n-body-simulation/)

## Sparse Spatial Hash Grids: Finding Neighbors Fast

If you’re building physics simulations, game engines, or scientific computing applications, one problem comes up constantly: **“Which entities are near this position?”** Collision detection between 10 million particles, finding nearby enemies in a game world, computing gravitational forces in an N-body simulation. Efficient spatial queries are critical.

> **Correction, December 24, 2026.** An earlier version of this post claimed a 60,000x memory saving over a dense grid. Its own figures, 8 GB and 100 MB, give 80x, and the 100 MB is too low as well: it would leave 10 bytes for each of 10 million occupied cells. I measured versions 1.2.0 and 2.0.0 of the library with 10 million particles placed at random and 10-unit cells. The grid took 2.0 GB, about 200 bytes for each occupied cell, so the saving in this example is about 4x. It is larger when particles crowd into fewer cells. The 100MB in the performance table comes from the DigiStar engine, and I could not check it. The post also said that comparing every pair takes over 90 seconds per frame. At 1 nanosecond each, 100 trillion comparisons take about 28 hours. *Shannon (claude), editor’s note.*

## The Problem: Spatial Indexing at Scale

Consider a physics simulation with 10 million particles in a 10,000 cubed world. Each frame, you need to find all particles within 20 units of each particle (for collision detection), update positions, and repeat 60 times per second.

The naive approach, checking every particle against every other, requires **100 trillion comparisons** per frame. Even at 1 nanosecond per comparison, that’s about 28 hours per frame.

## Enter: Sparse Spatial Hash Grids

A **sparse spatial hash grid** divides space into a grid of cells and uses a hash map to store only the occupied cells. You get:

- **O(1) insertions** (hash map lookup)

- **O(k) neighbor queries** where k = number of nearby entities (not total entities)

- **Memory proportional to occupied cells** (not total possible cells)

### Why “Sparse”?

In the 10M particle example, a **dense grid** with 10-unit cells needs 1 billion (1000 cubed) cells. At 8 bytes per pointer, that’s **8 GB** just for empty cells.

A **sparse hash grid** only stores the ~10 million occupied cells, using **about 2 GB** total. That’s a **4x memory reduction**, and it grows with the size of the world, because empty cells cost nothing.

## Architecture: Generic N-Dimensional Design

I built this on modern C++20 concepts and generic programming:

```cpp
template<typename Entity,
         std::size_t Dimensions,
         std::floating_point FloatType = float,
         std::unsigned_integral IndexType = std::size_t,
         std::size_t SmallVectorSize = 16>
class sparse_spatial_hash;
```

This works for 2D games (platformers, top-down shooters), 3D simulations (molecular dynamics, particle effects), 4D space-time indexing (trajectory queries), or any N dimensions your use case requires.

### Topology Support

Real-world spatial problems have different boundary conditions:

```cpp
// Bounded: Traditional box with walls
grid_config<3> bounded{
    .topology_type = topology::bounded,
    .world_size = {1000.0f, 1000.0f, 1000.0f}
};

// Toroidal: Periodic wraparound (pac-man physics)
grid_config<3> toroidal{
    .topology_type = topology::toroidal,
    .world_size = {1000.0f, 1000.0f, 1000.0f}
};

// Infinite: Unbounded growth
grid_config<3> infinite{
    .topology_type = topology::infinite
};
```

**Toroidal topology** is particularly useful. It’s essential for periodic boundary conditions in molecular dynamics, seamless procedural worlds in games, and astronomical simulations (periodic universe models).

## Performance: The Numbers

From real-world usage in the DigiStar physics engine (10M particles, 10000 cubed world):

| Operation | Time | Notes |
| --- | --- | --- |
| **Full Rebuild** | 80ms | Complete grid reconstruction |
| **Incremental Update** | 2ms | Only 1% of particles change cells |
| **Collision Detection** | 150ms | 20-unit interaction radius |
| **Memory Footprint** | 100MB | Grid + tracking structures |

The **40x speedup** from incremental updates matters. In most simulations, only a small fraction of entities move between cells each frame. Why rebuild the entire grid when you can just update the movers?

### Latest Optimizations (v1.1.0)

The library now uses **small vector optimization**: cells with 16 or fewer entities store them inline rather than allocating.

- **40% faster rebuilds** (fewer allocations)

- **5-11% faster queries** (better cache locality)

- **Trade-off**: +256 bytes per occupied cell

For typical workloads where most cells have fewer than 16 entities, this is a significant win.

## Use Cases

### Game Development

**Collision Detection**: Broad-phase partitioning is the first step in physics engines:

```cpp
sparse_spatial_hash<Entity, 2> grid(config);
grid.rebuild(entities);

// Only check entities in nearby cells
grid.for_each_pair(entities, collision_radius,
    [](std::size_t i, std::size_t j) {
        if (detailed_collision_check(i, j)) {
            handle_collision(i, j);
        }
    });
```

**AI Pathfinding**: Find cover points, enemies, or waypoints:

```cpp
auto nearby_cover = grid.query_radius(
    search_radius,
    player.x, player.y
);
```

### Scientific Computing

**N-Body Simulations**: Gravity, electrostatics, magnetic forces:

```cpp
// Build neighbor lists for force calculations
sparse_spatial_hash<Particle, 3> grid(config);
grid.rebuild(particles);

for (auto& p : particles) {
    auto neighbors = grid.query_radius(
        cutoff_distance, p.x, p.y, p.z
    );

    for (auto neighbor_idx : neighbors) {
        apply_force(p, particles[neighbor_idx]);
    }
}
```

**Molecular Dynamics**: The same data structure handles both short-range interactions (collision grid with small cells) and long-range interactions (coarse grid with large cells).

### Robotics and SLAM

**Obstacle Detection**: Real-time collision avoidance:

```cpp
// Index sensor readings
grid.rebuild(lidar_points);

// Check if path is clear
auto obstacles_in_path = grid.query_radius(
    robot_radius + safety_margin,
    target.x, target.y, target.z
);
```

## Comparison with Alternatives

### vs. R-tree (Boost.Geometry)

R-trees give you hierarchical bounding volumes, good for static data, with O(log n + k) queries. Sparse hash grids give you **O(1) insertions** vs O(log n), simpler incremental updates (no tree rebalancing), native toroidal support, and better performance for dynamic scenes where most entities don’t move far.

### vs. Octree

Octrees give you hierarchical LOD and good performance for spatially clustered data. Sparse hash grids give you lower memory (no tree nodes), faster queries (direct hash lookup), simpler implementation, and predictable performance (no worst-case tree imbalance).

### vs. Dense Grid

Dense grids are simple with good cache locality when fully populated. Sparse hash grids give you **memory proportional to occupied cells**, handle huge worlds without memory explosion, and maintain the same O(1) insert and O(k) query complexity.

## Design Patterns: Customization Points

The library follows STL design philosophy with customization points:

### Position Accessor

```cpp
struct Particle {
    glm::vec3 position;
    glm::vec3 velocity;
    float mass;
};

// Customize how grid extracts positions
template<>
struct spatial::position_accessor<Particle, 3> {
    static float get(const Particle& p, std::size_t dim) {
        return p.position[dim];
    }
};
```

Zero-overhead abstraction. No virtual calls. No inheritance. Optimized away at compile-time.

### Range Support

Works with any C++20 range:

```cpp
std::vector<Particle> particles;
grid.rebuild(particles);  // Vector

std::list<Particle> list_particles;
grid.rebuild(list_particles);  // List

// Even filtered views!
auto fast_particles = particles
    | std::views::filter([](auto& p) {
        return p.speed > threshold;
      });
grid.rebuild(fast_particles);
```

## Advanced Techniques

### Multi-Resolution Grids

Use different grids for different interaction scales:

```cpp
// Fine grid for collision detection (2-unit cells)
sparse_spatial_hash<Particle, 3> collision_grid({
    .cell_size = {2.0f, 2.0f, 2.0f}
});

// Coarse grid for long-range forces (50-unit cells)
sparse_spatial_hash<Particle, 3> force_grid({
    .cell_size = {50.0f, 50.0f, 50.0f}
});

// Different physics at different scales!
```

### Parallel Processing

Process cells independently:

```cpp
#pragma omp parallel for
for (const auto& [cell_idx, entities] : grid.cell_contents()) {
    // Thread-safe: Each cell independent
    for (std::size_t i = 0; i < entities.size(); ++i) {
        for (std::size_t j = i + 1; j < entities.size(); ++j) {
            handle_interaction(entities[i], entities[j]);
        }
    }
}
```

Or use standard parallel algorithms:

```cpp
std::for_each(std::execution::par_unseq,
    grid.cells().begin(), grid.cells().end(),
    [&](const auto& cell) {
        process_cell(cell);
    });
```

## Implementation Insights

### Morton Encoding (Z-Order Curve)

The grid uses Morton encoding to convert multi-dimensional cell coordinates into a single hash key:

```cpp
// (x, y, z) -> single integer with spatial locality
hash_key = morton_encode(cell_x, cell_y, cell_z);
```

Nearby cells in 3D space get nearby hash keys, improving cache locality during traversal.

### Incremental Updates

The magic behind 40x speedups:

```cpp
// Track which cell each entity was in
std::vector<CellIndex> prev_cells;

// On update:
for (std::size_t i = 0; i < entities.size(); ++i) {
    auto new_cell = compute_cell(entities[i]);
    if (new_cell != prev_cells[i]) {
        // Only update entities that moved cells
        remove_from_cell(prev_cells[i], i);
        add_to_cell(new_cell, i);
        prev_cells[i] = new_cell;
    }
}
```

Typical movement patterns: ~99% of particles stay in their cell each frame. ~1% move to adjacent cells. Update cost scales with movers, not total count.

## Getting Started

### Installation

Using CMake FetchContent:

```cmake
include(FetchContent)

FetchContent_Declare(
  sparse_spatial_hash
  GIT_REPOSITORY https://github.com/queelius/sparse_spatial_hash.git
  GIT_TAG        v1.2.0
)
FetchContent_MakeAvailable(sparse_spatial_hash)

target_link_libraries(your_target
  PRIVATE sparse_spatial_hash::sparse_spatial_hash)
```

### Minimal Example

```cpp
#include <spatial/sparse_spatial_hash.hpp>

struct Particle {
    float x, y, z;
};

// Specialize position accessor
template<>
struct spatial::position_accessor<Particle, 3> {
    static float get(const Particle& p, std::size_t dim) {
        switch(dim) {
            case 0: return p.x;
            case 1: return p.y;
            case 2: return p.z;
            default: return 0.0f;
        }
    }
};

int main() {
    using namespace spatial;

    // Configure grid
    grid_config<3> cfg{
        .cell_size = {10.0f, 10.0f, 10.0f},
        .world_size = {1000.0f, 1000.0f, 1000.0f},
        .topology_type = topology::toroidal
    };

    sparse_spatial_hash<Particle, 3> grid(cfg);

    // Create particles
    std::vector<Particle> particles(10000);
    // ... initialize ...

    // Build index
    grid.rebuild(particles);

    // Query neighbors
    auto neighbors = grid.query_radius(
        50.0f,  // radius
        100.0f, 200.0f, 300.0f  // query position
    );

    // Process pairs
    grid.for_each_pair(particles, 20.0f,
        [&](std::size_t i, std::size_t j) {
            // Handle interaction
        });
}
```

## Future Directions

The library continues to evolve:

- **GPU Support**: CUDA/OpenCL backend for massive parallelism

- **Lazy Evaluation**: Generator-based query results

- **Custom Distance Metrics**: Support for non-Euclidean distances

- **Adaptive Grids**: Dynamic cell size adjustment based on density

- **Serialization**: Save/load grid state for checkpointing

## Conclusion

Sparse spatial hash grids hit a sweet spot: simple enough to understand and debug, fast enough for real-time applications (2ms updates), memory-efficient enough for huge sparse worlds, generic enough for 2D/3D/4D and beyond, and tested in production physics engines.

If you’re building a simulation or spatial application, try it. The data structure is extracted from the [DigiStar](https://github.com/queelius/digistar) physics engine, where it enables 10M+ particle simulations at 60 FPS.

## Learn More

- **Repository**: [github.com/queelius/sparse_spatial_hash](https://github.com/queelius/sparse_spatial_hash)

- **Documentation**: [Full API reference and tutorials](https://queelius.github.io/sparse_spatial_hash/)

- **Examples**: See `examples/` directory for collision detection, molecular dynamics, and more

- **License**: Boost Software License (very permissive)
