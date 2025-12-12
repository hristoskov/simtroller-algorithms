# Contributing Guidelines

Thank you for contributing to the algorithm repository! This guide will help you create algorithms that work seamlessly with CPPModel.

## Before You Start

1. **Check existing algorithms** - Your algorithm might already exist
2. **Understand the architecture** - Read the README.md first
3. **Test locally** - Ensure your algorithm works before submitting
4. **Consider using your own repository** - Own and maintain algorithms you write

## Creating a New Algorithm

### Step 1: Create Algorithm Directory

```bash
mkdir -p algorithms/my-algorithm
cd algorithms/my-algorithm
```

### Step 2: Define the Algorithm (`definition.json`)

```json
{
  "id": "my-algorithm",
  "name": "My Algorithm",
  "shortName": "MyAlg",
  "description": "A brief description of what this algorithm does",
  "category": "controller",
  "complexity": "beginner",
  "simulationMode": "closed-loop",
  "plantId": "first-order-plant",
  "parameters": [
    {
      "id": "gain",
      "name": "Gain",
      "description": "Controller gain factor",
      "min": 0,
      "max": 10,
      "default": 1,
      "step": 0.1,
      "unit": ""
    }
  ],
  "tags": ["control", "simple"],
  "inputs": [
    { "id": "setpoint", "name": "Setpoint", "color": "#22c55e" },
    { "id": "feedback", "name": "Feedback", "color": "#3b82f6" }
  ],
  "outputs": [
    { "id": "output", "name": "Control Output", "color": "#ef4444" }
  ]
}
```

### Step 3: Implement the Cyclic Function (`cyclic.ts`)

```typescript
/**
 * My Algorithm - Cyclic Function
 * 
 * This function is called every simulation step.
 * It MUST be a pure function with no side effects.
 */
export function cyclic(
  params: Record<string, number>,
  inputs: { setpoint: number; feedback?: number; [key: string]: number | undefined },
  state: { output: number; [key: string]: unknown } | null,
  dt: number
): { output: number; [key: string]: unknown } {
  // Initialize state on first call
  if (state === null) {
    return {
      output: 0,
      // Add your initial state here
    };
  }

  // Get parameters
  const { gain } = params;
  
  // Get inputs
  const setpoint = inputs.setpoint;
  const feedback = inputs.feedback ?? state.output;
  
  // Calculate error
  const error = setpoint - feedback;
  
  // Your algorithm logic
  const output = gain * error;
  
  // Return new state
  return {
    output,
    // Update your state here
  };
}
```

### Step 4: Write Documentation (`docs.md`)

```markdown
# My Algorithm

## Overview

Brief description of the algorithm and its purpose.

## Theory

Mathematical background and equations:

$$u(t) = K \cdot e(t)$$

Where:
- $u(t)$ is the control output
- $K$ is the gain
- $e(t)$ is the error signal

## Parameters

| Parameter | Description | Range | Default |
|-----------|-------------|-------|---------|
| gain | Controller gain | 0-10 | 1 |

## Usage

When to use this algorithm and typical applications.

## References

1. Author, "Title", Publication, Year
```

### Step 5: Create Code Templates

**`templates/c.template`**
```c
/**
 * My Algorithm - C Implementation
 * Generated from CPPModel
 */

#include <stdint.h>

typedef struct {
    float output;
    // Add state variables
} MyAlgorithmState;

typedef struct {
    float gain;
} MyAlgorithmParams;

void my_algorithm_init(MyAlgorithmState* state) {
    state->output = 0.0f;
}

float my_algorithm_cyclic(
    const MyAlgorithmParams* params,
    float setpoint,
    float feedback,
    MyAlgorithmState* state,
    float dt
) {
    float error = setpoint - feedback;
    state->output = params->gain * error;
    return state->output;
}
```

**`templates/cpp.template`**
```cpp
/**
 * My Algorithm - C++ Implementation
 * Generated from CPPModel
 */

#pragma once
#include <cstdint>

class MyAlgorithm {
public:
    struct Params {
        float gain = 1.0f;
    };

private:
    float output_ = 0.0f;

public:
    void init() {
        output_ = 0.0f;
    }

    float cyclic(const Params& params, float setpoint, float feedback, float dt) {
        float error = setpoint - feedback;
        output_ = params.gain * error;
        return output_;
    }

    float getOutput() const { return output_; }
};
```

### Step 6: Register in `algorithms.json`

Add your algorithm to the root `algorithms.json`:

```json
{
  "algorithms": [
    {
      "id": "my-algorithm",
      "path": "algorithms/my-algorithm"
    }
  ]
}
```

## Code Style Guidelines

### TypeScript (cyclic.ts)

- Use explicit types
- No external imports
- Pure functions only
- Meaningful variable names
- Comments for complex logic

### Documentation (docs.md)

- Clear structure with headers
- Parameter tables
- Mathematical notation (LaTeX)
- Practical examples
- References when applicable

### Templates (C/C++)

- Follow embedded systems best practices
- Avoid dynamic allocation
- Use fixed-point when appropriate
- Include initialization functions
- Document memory requirements

## Testing Your Algorithm

Before submitting, verify:

1. **Schema validation** - definition.json matches schema
2. **Cyclic function** - Pure, deterministic, no side effects
3. **Simulation** - Works in CPPModel playground
4. **Documentation** - Complete and accurate
5. **Templates** - Compile without errors

## Pull Request Process

1. Create a feature branch: `git checkout -b add-my-algorithm`
2. Add your algorithm files
3. Update `algorithms.json`
4. Test thoroughly
5. Submit PR with description:
   - What the algorithm does
   - Use cases
   - Any special considerations

## Questions?

Open an issue for questions or suggestions.
