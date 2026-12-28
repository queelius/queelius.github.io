---
title: "DAGShell - Directed Acyclic Graph Shell"
url: "https://metafunctor.com/projects/dagshell/"
section: "projects"
date: "2025-09-22"
description: "A virtual POSIX filesystem with content-addressable DAG structure. Features immutable nodes, Git-style hashing, functional transformations, and an embedded Scheme interpreter."
---

Python
active
tools

# DAGShell - Directed Acyclic Graph Shell

A virtual POSIX filesystem with content-addressable DAG structure. Features immutable nodes, Git-style hashing, functional transformations, and an embedded Scheme interpreter.

Quick Install

```
pip install dagshell
```

[GitHub](https://github.com/queelius/dagshell)
[PyPI](https://pypi.org/project/dagshell/)
Language
Python
Status
Active
Started
2025
Repository
[View on GitHub](https://github.com/queelius/dagshell)

# DagShell

A virtual POSIX-compliant filesystem implementation with content-addressable DAG structure.

## Quick Start

```bash
# Install the package
pip install -e .

# Start the terminal emulator
python -m dagshell.terminal

# Or use the Python API directly
python
>>> from dagshell.dagshell_fluent import DagShell
>>> shell = DagShell()
>>> shell.mkdir("/project").cd("/project")
>>> shell.echo("Hello, DagShell!").out("README.md")
>>> shell.save("my_project.json")
```

## Features

- **Content-Addressable Filesystem**: SHA256-based deduplication

- **Virtual POSIX Environment**: Complete filesystem in JSON

- **Multiple Interfaces**: Python API, Scheme DSL, Terminal emulator

- **Persistence**: Save/load filesystem state as JSON

- **Virtual Devices**: /dev/null, /dev/random, /dev/zero

- **Directory Navigation**: cd, pushd, popd, dirs

- **Import/Export**: Transfer files between real and virtual filesystems

- **Command History**: Track and recall previous commands

- **Comprehensive Testing**: 583 tests with 77% code coverage

## Development

```bash
# Run tests
python -m pytest tests/ -v

# Run with coverage
python -m pytest tests/ --cov=dagshell --cov-report=term
```

## License

MIT
