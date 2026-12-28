---
title: "XTK: A Symbolic Expression Toolkit for Term Rewriting"
url: "https://metafunctor.com/post/2025-11-30-xtk/"
section: "post"
date: "2025-11-30"
description: "A Python library for rule-based term rewriting with pattern matching, multiple input formats, and an interactive REPL."
tags:
  - "Python"
  - "symbolic-computation"
  - "term-rewriting"
  - "pattern-matching"
  - "REPL"
  - "mathematics"
---

# XTK: A Symbolic Expression Toolkit for Term Rewriting

November 30, 2025
Alex Towell
3 min read
Updated:
February 24, 2026
[Python](https://metafunctor.com/tags/python/)
[symbolic-computation](https://metafunctor.com/tags/symbolic-computation/)
[term-rewriting](https://metafunctor.com/tags/term-rewriting/)
[pattern-matching](https://metafunctor.com/tags/pattern-matching/)
[REPL](https://metafunctor.com/tags/repl/)
[mathematics](https://metafunctor.com/tags/mathematics/)

**[XTK](https://pypi.org/project/xpression-tk/)** (Expression Toolkit) is a Python library for symbolic computation through rule-based term rewriting. You define pattern-skeleton pairs, and the engine rewrites expressions by matching and substituting until it reaches a normal form.

I built this because I kept wanting a lightweight term rewriting system that wasn’t Mathematica. Something I could embed in other projects, extend with custom rules, and use from the command line.

## Quick Start

The fastest way to try it is the interactive REPL:

```bash
pip install xpression-tk
python3 -m xtk.cli
```

```fallback
xtk> (+ 2 3)
xtk> /rewrite
Rewritten: 5

xtk> (define square (lambda (x) (* x x)))
xtk> (square 4)
xtk> /rewrite
Rewritten: 16
```

## Core Concepts

### S-Expressions

XTK uses S-expressions as its primary representation. If you’ve used Lisp, this is familiar:

```fallback
(+ 1 2)           ; Addition
(* x (+ y 1))     ; Nested expressions
(lambda (x) x)    ; Lambda abstraction
```

### Infix Notation

For people who’d rather not count parentheses, there’s infix support:

```fallback
xtk> /infix 2 + 3 * 4
S-expr: (+ 2 (* 3 4))

xtk> /infix (x + y) * (x - y)
S-expr: (* (+ x y) (- x y))
```

### Rewrite Rules

Rules are `[pattern, skeleton]` pairs. Pattern variables bind to subexpressions, and skeleton references substitute them back:

```python
from xtk import rewriter

# Define rules: x + 0 => x, x * 0 => 0
rules = [
    [['+', ['?', 'x'], 0], [':', 'x']],  # x + 0 => x
    [['*', ['?', 'x'], 0], 0],            # x * 0 => 0
]

# Create rewriter and apply
rewrite = rewriter(rules)
result = rewrite(['+', 'a', 0])  # => 'a'
result = rewrite(['*', ['+', 'a', 'b'], 0])  # => 0
```

Pattern syntax:

- `['?', 'x']` matches any expression, binding it to `x`

- `[':', 'x']` references the matched binding in the skeleton

## Built-in Rewrite Rules

XTK ships with standard algebraic simplification rules:

```fallback
; Arithmetic
(+ x 0) → x
(* x 1) → x
(* x 0) → 0
(- x x) → 0

; Boolean
(and true x) → x
(or false x) → x
(not (not x)) → x

; Lambda calculus
((lambda (x) body) arg) → body[x := arg]
```

## Step-by-Step Tracing

This is where it gets useful for teaching. You can watch the rewriting steps:

```fallback
xtk> (* (+ 1 2) (- 5 5))
xtk> /trace

Step 1: (* (+ 1 2) (- 5 5))
  Rule: (+ a b) → eval
  Result: (* 3 (- 5 5))

Step 2: (* 3 (- 5 5))
  Rule: (- a a) → 0
  Result: (* 3 0)

Step 3: (* 3 0)
  Rule: (* x 0) → 0
  Result: 0

Final: 0
```

## REPL Commands

```gdscript3
/help           Show all commands
/rewrite        Apply rewrite rules
/step           Single rewrite step
/trace          Show rewrite trace
/rules          List active rules
/load file.xtk  Load rule definitions
/infix expr     Parse infix to S-expr
/tree           Show expression tree
/quit           Exit REPL
```

## Python API

```python
from xtk import Expression, RuleSet, Engine

# Create engine with standard rules
engine = Engine.with_standard_rules()

# Parse and rewrite
expr = Expression.parse("(* (+ 1 2) (+ 3 4))")
result = engine.rewrite(expr)
print(result)  # 21

# Custom rules
rules = RuleSet([
    Rule.parse("(square ?x) → (* ?x ?x)"),
    Rule.parse("(cube ?x) → (* ?x ?x ?x)"),
])
engine.add_rules(rules)

expr = Expression.parse("(+ (square 3) (cube 2))")
result = engine.rewrite(expr)
print(result)  # 17
```

## Expression Visualization

The REPL renders expression trees in ASCII:

```fallback
xtk> (* (+ a b) (- c d))
xtk> /tree

        *
       / \
      +   -
     / \ / \
    a  b c  d
```

## Use Cases

- **Computer algebra**: Symbolic differentiation, integration

- **Compiler optimization**: Peephole optimization rules

- **Theorem proving**: Automated reasoning steps

- **DSL implementation**: Custom language semantics via rewrite rules

- **Education**: Teaching term rewriting and lambda calculus

## Installation

```bash
pip install xpression-tk
```

## Resources

- **PyPI**: [pypi.org/project/xpression-tk/](https://pypi.org/project/xpression-tk/)

- **GitHub**: [github.com/queelius/xtk](https://github.com/queelius/xtk)
