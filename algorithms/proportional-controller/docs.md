# Proportional Controller (P Controller)

## Overview

The Proportional Controller is the simplest form of feedback control. It produces an output signal proportional to the current error value - the difference between the desired setpoint and the measured process variable.

## Theory

The proportional control law is defined as:

```
u(t) = Kp × e(t)
```

Where:
- **u(t)** - Control output at time t
- **Kp** - Proportional gain
- **e(t)** - Error signal: e(t) = setpoint - feedback

### Block Diagram

```
    setpoint ──┬──►[+]──► e(t) ──►[ Kp ]──► u(t) ──►[ Plant ]──┬──► output
               │   [-]                                          │
               │    ▲                                           │
               │    └───────────────────────────────────────────┘
               │                    feedback
```

## Parameters

| Parameter | Symbol | Range | Default | Description |
|-----------|--------|-------|---------|-------------|
| Proportional Gain | Kp | 0 - 20 | 2 | Multiplier for error signal |

### Effect of Kp

| Kp Value | Response Speed | Steady-State Error | Stability |
|----------|---------------|-------------------|-----------|
| Low | Slow | Large | More stable |
| Medium | Moderate | Moderate | Balanced |
| High | Fast | Small | May oscillate |

## Characteristics

### Advantages
- Simple to implement and tune
- Fast response to errors
- No computational complexity
- Stable for most systems

### Limitations
- **Steady-state error**: Cannot eliminate error in systems with constant disturbances
- **Overshoot**: High gains can cause oscillations
- **No integral action**: Doesn't account for accumulated error

## When to Use

✅ **Good for:**
- Simple systems requiring basic control
- Educational purposes
- Systems where steady-state error is acceptable
- Fast-responding processes

❌ **Not ideal for:**
- Systems requiring zero steady-state error
- Processes with large disturbances
- Systems with significant delays

## Implementation Notes

### Embedded Systems

```c
float p_controller(float setpoint, float feedback, float kp) {
    float error = setpoint - feedback;
    return kp * error;
}
```

### Output Limiting

In practice, you may want to limit the output:

```c
float output = kp * error;
if (output > MAX_OUTPUT) output = MAX_OUTPUT;
if (output < MIN_OUTPUT) output = MIN_OUTPUT;
```

## Tuning Guidelines

1. **Start with low Kp** (e.g., 0.5)
2. **Increase gradually** until response is acceptable
3. **Watch for oscillations** - reduce if system becomes unstable
4. **Consider adding I or D** if steady-state error is unacceptable

## References

1. Åström, K.J. and Murray, R.M., "Feedback Systems: An Introduction for Scientists and Engineers", Princeton University Press, 2008
2. Ogata, K., "Modern Control Engineering", Prentice Hall, 5th Edition
